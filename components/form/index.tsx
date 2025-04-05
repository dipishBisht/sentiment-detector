"use client"

import type React from "react"

import { useState } from "react"
import axios from "axios"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2, Smile, Frown, Meh } from "lucide-react"
import { motion } from "framer-motion"

export default function JournalForm() {
    const [content, setContent] = useState("")
    const [sentiment, setSentiment] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setSubmitted(false)

        try {
            const response = await axios.post("/api/journal", { content })
            setSentiment(response.data.sentiment)
            setSubmitted(true)
        } catch (error) {
            console.error("Error submitting journal:", error)
        }

        setLoading(false)
    }

    const getSentimentIcon = () => {
        if (!sentiment) return null

        if (sentiment.toLowerCase().includes("positive")) {
            return <Smile className="h-6 w-6 text-emerald-500" />
        } else if (sentiment.toLowerCase().includes("negative")) {
            return <Frown className="h-6 w-6 text-rose-500" />
        } else {
            return <Meh className="h-6 w-6 text-amber-500" />
        }
    }

    const getSentimentColor = () => {
        if (!sentiment) return "bg-slate-100 text-slate-800"

        if (sentiment.toLowerCase().includes("positive")) {
            return "bg-emerald-100 text-emerald-800 border-emerald-200"
        } else if (sentiment.toLowerCase().includes("negative")) {
            return "bg-rose-100 text-rose-800 border-rose-200"
        } else {
            return "bg-amber-100 text-amber-800 border-amber-200"
        }
    }

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Card className="shadow-lg border-slate-200 dark:border-slate-700">
                <CardHeader>
                    <CardTitle className="text-2xl">Write a Journal Entry</CardTitle>
                    <CardDescription>
                        Express your thoughts freely. Your entries are analyzed for emotional patterns.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Textarea
                                className="min-h-[200px] resize-none p-4 text-base focus-visible:ring-teal-500"
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                placeholder="How are you feeling today? What's on your mind?"
                                disabled={loading}
                            />
                            <div className="flex justify-end text-xs text-slate-500">{content.length} characters</div>
                        </div>

                        <div className="flex justify-between items-center">
                            <div className="text-sm text-slate-500">
                                {submitted && sentiment && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.3 }}
                                        className="flex items-center gap-2"
                                    >
                                        <Badge variant="outline" className={`px-3 py-1 ${getSentimentColor()}`}>
                                            <span className="flex items-center gap-1.5">
                                                {getSentimentIcon()}
                                                {sentiment}
                                            </span>
                                        </Badge>
                                    </motion.div>
                                )}
                            </div>

                            <Button
                                type="submit"
                                disabled={loading || content.trim().length === 0}
                                className="bg-teal-600 hover:bg-teal-700 text-white"
                            >
                                {loading ? (
                                    <span className="flex items-center gap-2">
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Analyzing...
                                    </span>
                                ) : (
                                    "Submit Entry"
                                )}
                            </Button>
                        </div>
                    </form>
                </CardContent>
                <CardFooter className="flex justify-center border-t bg-slate-50 dark:bg-slate-800/50 py-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                        Your entries help build awareness of your emotional patterns over time.
                    </p>
                </CardFooter>
            </Card>

            {submitted && sentiment && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="mt-6 p-4 rounded-lg bg-white dark:bg-slate-800 shadow border border-slate-200 dark:border-slate-700"
                >
                    <h3 className="font-medium mb-2">Journal Insights</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                        Your entry shows a {sentiment.toLowerCase()} tone. Tracking these patterns can help you understand your
                        emotional trends.
                    </p>
                </motion.div>
            )}
        </motion.div>
    )
}

