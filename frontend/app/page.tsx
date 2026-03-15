'use client';

import Link from 'next/link';
import { ArrowRight, Mic, Brain, FileText, Trophy } from 'lucide-react';

export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Header */}
            <header className="py-6 px-8 flex justify-between items-center">
                <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    InterviewAI
                </div>
                <div className="space-x-4">
                    <Link
                        href="/login"
                        className="px-6 py-2 text-gray-700 hover:text-blue-600 transition"
                    >
                        Login
                    </Link>
                    <Link
                        href="/signup"
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                        Get Started
                    </Link>
                </div>
            </header>

            {/* Hero Section */}
            <section className="max-w-6xl mx-auto px-8 py-20 text-center">
                <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Ace Your Next Interview with AI
                </h1>
                <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                    Get real-time AI feedback on your answers, track DSA progress with smart recommendations,
                    and optimize your resume for ATS systems.
                </p>
                <Link
                    href="/signup"
                    className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-700 transition transform hover:scale-105"
                >
                    Start Practicing Free
                    <ArrowRight className="ml-2" size={20} />
                </Link>
            </section>

            {/* Features */}
            <section className="max-w-6xl mx-auto px-8 py-16">
                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<Mic className="w-12 h-12 text-blue-600" />}
                        title="AI Mock Interviews"
                        description="Record your answers and get instant AI feedback on technical correctness, clarity, and confidence."
                    />
                    <FeatureCard
                        icon={<Brain className="w-12 h-12 text-purple-600" />}
                        title="Smart DSA Recommender"
                        description="Track your progress and get AI-powered problem recommendations based on your weak areas."
                    />
                    <FeatureCard
                        icon={<FileText className="w-12 h-12 text-indigo-600" />}
                        title="Resume Analyzer"
                        description="Upload your resume and get ATS compatibility scores with actionable improvement suggestions."
                    />
                </div>
            </section>

            {/* Stats */}
            <section className="max-w-6xl mx-auto px-8 py-16">
                <div className="bg-white rounded-2xl shadow-xl p-12">
                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        <StatCard number="500+" label="Students Prepared" />
                        <StatCard number="95%" label="Success Rate" />
                        <StatCard number="10K+" label="Practice Sessions" />
                    </div>
                </div>
            </section>
        </div>
    );
}

function FeatureCard({ icon, title, description }: any) {
    return (
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
            <div className="mb-4">{icon}</div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </div>
    );
}

function StatCard({ number, label }: any) {
    return (
        <div>
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {number}
            </div>
            <div className="text-gray-600 mt-2">{label}</div>
        </div>
    );
}
