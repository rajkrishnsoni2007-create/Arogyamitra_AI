'use client';

import * as React from 'react';
import { MessageCircle, X, Send, Mic, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useLanguage } from '@/components/language-provider';
import { getProfile } from '@/lib/storage';
import type { ChatMessage, HealthProfile } from '@/lib/types';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

/**
 * Floating chat widget that appears on every page.
 * Calls the /api/ai route with feature: "chat".
 * Includes quick-question buttons and voice input.
 */
export function ChatbotWidget() {
  const { t, lang } = useLanguage();
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [listening, setListening] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const quickQuestions =
    lang === 'hi'
      ? [
          'मेरी कोलेस्ट्रॉल बढ़ा हुआ है, क्या खाना चाहिए?',
          'थायरॉइड के लिए कौन सा योग अच्छा है?',
          'विटामिन डी कम है तो क्या करें?',
        ]
      : [
          'What should I eat for high cholesterol?',
          'Which yoga is good for thyroid?',
          'My vitamin D is low, what should I do?',
        ];

  // Scroll to bottom when new messages arrive
  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function sendQuestion(question: string) {
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    if (trimmed.length > 500) {
      toast({ title: 'Too long', description: 'Please keep your question under 500 characters.', variant: 'destructive' });
      return;
    }

    const userMsg: ChatMessage = { role: 'user', content: trimmed, timestamp: Date.now() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const profile: HealthProfile | null = getProfile();
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          feature: 'chat',
          question: trimmed,
          history: newMessages.slice(-6).map((m) => ({ role: m.role, content: m.content })),
          profile,
        }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || 'Something went wrong.');
      const reply: ChatMessage = {
        role: 'assistant',
        content: data.data.reply,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, reply]);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not get a response. Please try again.';
      toast({ title: 'Error', description: msg, variant: 'destructive' });
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: msg, timestamp: Date.now() },
      ]);
    } finally {
      setLoading(false);
    }
  }

  // Voice input using the browser's SpeechRecognition API
  function startVoice() {
    const SR =
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;
    if (!SR) {
      toast({ title: 'Not supported', description: 'Voice input is not supported in this browser.', variant: 'destructive' });
      return;
    }
    const recognition = new (SR as new () => {
      lang: string;
      interimResults: boolean;
      onresult: (e: { results: { 0: { 0: { transcript: string } } } }) => void;
      onend: () => void;
      onerror: () => void;
      start: () => void;
      stop: () => void;
    })();
    recognition.lang = lang === 'hi' ? 'hi-IN' : 'en-US';
    recognition.interimResults = false;
    setListening(true);
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
      setListening(false);
    };
    recognition.onend = () => setListening(false);
    recognition.onerror = () => {
      setListening(false);
      toast({ title: 'Error', description: 'Could not hear you. Please try again.', variant: 'destructive' });
    };
    recognition.start();
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:scale-105 hover:bg-primary/90 focus-ring"
        aria-label={open ? 'Close chat' : 'Open chat assistant'}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        {!open && (
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="absolute h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative h-3 w-3 rounded-full bg-accent" />
          </span>
        )}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-5 z-50 flex h-[min(560px,80vh)] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl animate-scale-in">
          {/* Header */}
          <div className="flex items-center gap-2 border-b bg-primary px-4 py-3 text-primary-foreground">
            <MessageCircle className="h-5 w-5" />
            <div>
              <p className="text-sm font-semibold">AarogyaMitra Assistant</p>
              <p className="text-xs text-primary-foreground/70">AI-powered • Educational only</p>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 px-4 py-3" ref={scrollRef}>
            {messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 py-8 text-center">
                <MessageCircle className="h-10 w-10 text-muted-foreground/40" />
                <p className="text-sm text-muted-foreground">
                  {lang === 'hi'
                    ? 'नमस्ते! मैं आपके स्वास्थ्य सवालों में मदद कर सकता हूँ। नीचे से एक सवाल चुनें या अपना लिखें।'
                    : 'Hello! I can help with your health questions. Pick a question below or type your own.'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={cn(
                      'flex flex-col gap-1',
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    )}
                  >
                    <div
                      className={cn(
                        'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm',
                        msg.role === 'user'
                          ? 'bg-primary text-primary-foreground rounded-br-sm'
                          : 'bg-muted text-foreground rounded-bl-sm'
                      )}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {lang === 'hi' ? 'सोच रहा हूँ...' : 'Thinking...'}
                  </div>
                )}
              </div>
            )}
          </ScrollArea>

          {/* Quick questions */}
          {messages.length === 0 && (
            <div className="flex flex-wrap gap-1.5 px-4 pb-2">
              {quickQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => sendQuestion(q)}
                  className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-foreground transition-colors hover:bg-accent/10 hover:border-accent focus-ring"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="border-t p-3">
            <div className="flex items-end gap-2">
              <button
                onClick={startVoice}
                className={cn(
                  'flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-colors focus-ring',
                  listening
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-input hover:bg-accent/10'
                )}
                aria-label="Voice input"
              >
                <Mic className="h-4 w-4" />
              </button>
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendQuestion(input);
                  }
                }}
                placeholder={lang === 'hi' ? 'अपना सवाल लिखें...' : 'Type your question...'}
                className="min-h-[40px] max-h-24 resize-none text-sm"
                rows={1}
                disabled={loading}
              />
              <Button
                size="icon"
                onClick={() => sendQuestion(input)}
                disabled={loading || !input.trim()}
                className="h-9 w-9 shrink-0 focus-ring"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
