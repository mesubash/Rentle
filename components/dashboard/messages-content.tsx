"use client"

import { Card } from "@/components/ui/card"
import { Send, Search } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"

export function MessagesContent() {
  const [selectedChat, setSelectedChat] = useState(0)

  const chats = [
    {
      id: 1,
      name: "Sarah Johnson",
      avatar: "SJ",
      lastMessage: "When can I pick up the Tesla?",
      timestamp: "2 hours ago",
      unread: 2,
      messages: [
        { sender: "Sarah", text: "Hi! I'm interested in renting the Tesla Model 3", time: "10:30 AM" },
        { sender: "You", text: "Great! It's available next weekend", time: "10:35 AM" },
        { sender: "Sarah", text: "When can I pick up the Tesla?", time: "11:00 AM" },
      ],
    },
    {
      id: 2,
      name: "Mike Chen",
      avatar: "MC",
      lastMessage: "Thanks for the great rental experience!",
      timestamp: "1 day ago",
      unread: 0,
      messages: [
        { sender: "Mike", text: "The MacBook works perfectly", time: "Yesterday" },
        { sender: "You", text: "Glad to hear that!", time: "Yesterday" },
      ],
    },
    {
      id: 3,
      name: "Emma Wilson",
      avatar: "EW",
      lastMessage: "Is the camera still available?",
      timestamp: "3 days ago",
      unread: 0,
      messages: [{ sender: "Emma", text: "Is the camera still available?", time: "3 days ago" }],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Messages</h1>
          <p className="text-muted-foreground">Chat with renters and owners</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 h-[600px]">
          {/* Chat List */}
          <motion.div
            className="md:col-span-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="h-full flex flex-col p-4">
              <div className="mb-4 relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search messages..."
                  className="w-full pl-10 pr-4 py-2 bg-secondary rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <motion.div
                className="flex-1 overflow-y-auto space-y-2"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {chats.map((chat, index) => (
                  <motion.button
                    key={chat.id}
                    variants={itemVariants}
                    onClick={() => setSelectedChat(index)}
                    className={`w-full text-left p-3 rounded-lg transition-all ${
                      selectedChat === index ? "bg-accent text-accent-foreground" : "hover:bg-secondary"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center font-bold text-sm">
                        {chat.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{chat.name}</p>
                        <p className="text-xs opacity-75 truncate">{chat.lastMessage}</p>
                      </div>
                      {chat.unread > 0 && (
                        <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {chat.unread}
                        </span>
                      )}
                    </div>
                  </motion.button>
                ))}
              </motion.div>
            </Card>
          </motion.div>

          {/* Chat Window */}
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="h-full flex flex-col p-6">
              {/* Chat Header */}
              <div className="border-b border-border pb-4 mb-4">
                <h2 className="text-xl font-bold">{chats[selectedChat].name}</h2>
                <p className="text-sm text-muted-foreground">{chats[selectedChat].timestamp}</p>
              </div>

              {/* Messages */}
              <motion.div
                className="flex-1 overflow-y-auto space-y-4 mb-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {chats[selectedChat].messages.map((msg, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className={`flex ${msg.sender === "You" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        msg.sender === "You" ? "bg-accent text-accent-foreground" : "bg-secondary text-foreground"
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Message Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2 bg-secondary rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90"
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
