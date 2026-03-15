'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Home, Mic, Brain, FileText, Trophy, LogOut } from 'lucide-react';
import { authAPI } from '@/lib/api';
import toast from 'react-hot-toast';

export default function DashboardPage() {
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem('access_token');
        if (!token) {
            router.push('/login');
        }
    }, [router]);

    const handleLogout = () => {
        authAPI.logout();
        toast.success('Logged out successfully');
        router.push('/');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Header */}
            <header className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
                    <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        InterviewAI
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center px-4 py-2 text-gray-700 hover:text-red-600 transition"
                    >
                        <LogOut size={20} className="mr-2" />
                        Logout
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-8 py-12">
                <h1 className="text-3xl font-bold mb-8">Welcome to Your Dashboard</h1>

                {/* Quick Stats */}
                <div className="grid md:grid-cols-4 gap-6 mb-12">
                    <StatCard icon={<Mic />} label="Interviews" value="0" color="blue" />
                    <StatCard icon={<Brain />} label="Problems Solved" value="0" color="purple" />
                    <StatCard icon={<FileText />} label="Resume Score" value="-" color="indigo" />
                    <StatCard icon={<Trophy />} label="Total Points" value="0" color="yellow" />
                </div>

                {/* Feature Cards */}
                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureLink
                        href="/interview"
                        icon={<Mic className="w-12 h-12 text-blue-600" />}
                        title="AI Mock Interview"
                        description="Practice with AI-powered feedback"
                        status="Available"
                    />
                    <FeatureLink
                        href="/problems"
                        icon={<Brain className="w-12 h-12 text-purple-600" />}
                        title="DSA Problems"
                        description="Smart recommendations for you"
                        status="Coming Soon"
                    />
                    <FeatureLink
                        href="/resume"
                        icon={<FileText className="w-12 h-12 text-indigo-600" />}
                        title="Resume Analyzer"
                        description="Optimize your resume for ATS"
                        status="Coming Soon"
                    />
                </div>
            </main>
        </div>
    );
}

function StatCard({ icon, label, value, color }: any) {
    const colorClasses = {
        blue: 'from-blue-500 to-blue-600',
        purple: 'from-purple-500 to-purple-600',
        indigo: 'from-indigo-500 to-indigo-600',
        yellow: 'from-yellow-500 to-yellow-600',
    };

    return (
        <div className="bg-white rounded-xl shadow-lg p-6">
            <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${colorClasses[color]} text-white mb-4`}>
                {icon}
            </div>
            <div className="text-3xl font-bold">{value}</div>
            <div className="text-gray-600">{label}</div>
        </div>
    );
}

function FeatureLink({ href, icon, title, description, status }: any) {
    return (
        <Link href={href} className="block">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 cursor-pointer">
                <div className="mb-4">{icon}</div>
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <p className="text-gray-600 mb-4">{description}</p>
                <span className="text-sm text-blue-600 font-medium">{status} →</span>
            </div>
        </Link>
    );
}
