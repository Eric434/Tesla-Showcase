import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetChatMessages, useCreateChatMessage, useGetChatStats } from "@workspace/api-client-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card, CardContent } from "./ui/card";
import { MessageSquare, Users, Activity, Send } from "lucide-react";

export function CommunityChat() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [model, setModel] = useState("General");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: messages, refetch: refetchMessages } = useGetChatMessages({
    query: { refetchInterval: 5000, queryKey: ["chat-messages"] }
  });

  const { data: stats, refetch: refetchStats } = useGetChatStats({
    query: { refetchInterval: 10000, queryKey: ["chat-stats"] }
  });

  const createMessage = useCreateChatMessage();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !message.trim()) return;

    createMessage.mutate(
      { data: { username, message, model } },
      {
        onSuccess: () => {
          setMessage("");
          refetchMessages();
          refetchStats();
        }
      }
    );
  };

  return (
    <section id="community" className="min-h-screen bg-[#0a0a0a] py-24 relative border-t border-white/5">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white tracking-tight uppercase mb-4"
          >
            Tesla <span className="text-[#E31937]">Network</span>
          </motion.h2>
          <p className="text-white/60 font-light max-w-2xl mx-auto">
            Connect with owners, enthusiasts, and future drivers. Live discussions happening right now.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          <div className="lg:col-span-1 flex flex-col gap-6">
            <Card className="bg-white/5 border-white/10 rounded-none">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center">
                <Activity className="w-8 h-8 text-[#E31937] mb-4" />
                <span className="text-3xl font-bold text-white mb-1">{stats?.totalMessages || 0}</span>
                <span className="text-xs text-white/50 uppercase tracking-widest">Total Transmissions</span>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 rounded-none">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center">
                <Users className="w-8 h-8 text-[#E31937] mb-4" />
                <span className="text-3xl font-bold text-white mb-1">{stats?.totalUsers || 0}</span>
                <span className="text-xs text-white/50 uppercase tracking-widest">Active Nodes</span>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 rounded-none">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center">
                <MessageSquare className="w-8 h-8 text-[#E31937] mb-4" />
                <span className="text-xl font-bold text-white mb-1">{stats?.mostDiscussedModel || 'Loading...'}</span>
                <span className="text-xs text-white/50 uppercase tracking-widest">Trending Topic</span>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-3 flex flex-col bg-white/5 border border-white/10 rounded-none h-[600px]">
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              <AnimatePresence initial={false}>
                {messages?.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="flex flex-col bg-black/40 p-4 border-l-2 border-[#E31937]"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-white text-sm">{msg.username}</span>
                      <span className="text-xs text-white/40">{new Date(msg.createdAt).toLocaleTimeString()}</span>
                    </div>
                    <p className="text-white/80 text-sm font-light leading-relaxed mb-2">{msg.message}</p>
                    {msg.model && msg.model !== "General" && (
                      <span className="self-start text-[10px] uppercase tracking-widest bg-white/10 text-white/70 px-2 py-1">
                        {msg.model}
                      </span>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-white/10 bg-black/60">
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                <Input
                  placeholder="Callsign (Username)"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="bg-transparent border-white/20 text-white rounded-none focus-visible:ring-[#E31937] focus-visible:ring-1 sm:w-48"
                  required
                />
                <Select value={model} onValueChange={setModel}>
                  <SelectTrigger className="w-[140px] bg-transparent border-white/20 text-white rounded-none focus:ring-[#E31937]">
                    <SelectValue placeholder="Topic" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#111] border-white/20 text-white rounded-none">
                    <SelectItem value="General">General</SelectItem>
                    <SelectItem value="Model S">Model S</SelectItem>
                    <SelectItem value="Model 3">Model 3</SelectItem>
                    <SelectItem value="Model X">Model X</SelectItem>
                    <SelectItem value="Model Y">Model Y</SelectItem>
                    <SelectItem value="Cybertruck">Cybertruck</SelectItem>
                    <SelectItem value="Roadster">Roadster</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex-1 flex gap-2">
                  <Input
                    placeholder="Broadcast message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="flex-1 bg-transparent border-white/20 text-white rounded-none focus-visible:ring-[#E31937] focus-visible:ring-1"
                    required
                  />
                  <Button 
                    type="submit" 
                    disabled={createMessage.isPending}
                    className="bg-[#E31937] hover:bg-[#E31937]/90 text-white rounded-none px-6"
                  >
                    {createMessage.isPending ? <span className="animate-pulse">...</span> : <Send size={18} />}
                  </Button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}