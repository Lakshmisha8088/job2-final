import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Rocket, ArrowLeft, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';

const STORAGE_KEY = 'prp_test_checklist';
const TOTAL_TESTS = 10;

const ShipLocked = () => {
    const navigate = useNavigate();
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [checkedCount, setCheckedCount] = useState(0);

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const data = JSON.parse(saved);
            const count = Object.values(data).filter(Boolean).length;
            setCheckedCount(count);
            if (count >= TOTAL_TESTS) {
                setIsUnlocked(true);
            }
        }
    }, []);

    if (!isUnlocked) {
        return (
            <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
                <Card className="max-w-md w-full bg-white shadow-2xl overflow-hidden">
                    <div className="bg-red-50 p-6 flex justify-center border-b border-red-100">
                        <div className="p-4 bg-red-100 rounded-full text-red-600 animate-pulse">
                            <Lock size={48} />
                        </div>
                    </div>
                    <CardContent className="text-center pt-8 pb-8 px-8 space-y-4">
                        <h2 className="text-2xl font-bold text-slate-900">Access Denied</h2>
                        <p className="text-slate-600">
                            You cannot ship until all verification tests are passed.
                        </p>
                        <div className="inline-block px-4 py-1 bg-slate-100 rounded-full text-slate-600 font-mono text-sm font-bold">
                            Progress: {checkedCount} / {TOTAL_TESTS}
                        </div>
                        <button
                            onClick={() => navigate('/prp/07-test')}
                            className="w-full py-3 bg-slate-900 text-white rounded-lg font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 mt-4"
                        >
                            <ArrowLeft size={18} /> Back to Checklist
                        </button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-6 text-white overflow-hidden relative">
            {/* Confetti / Decor (Simplified CSS) */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-10 left-10 transform rotate-12"><Rocket size={100} /></div>
                <div className="absolute bottom-10 right-10 transform -rotate-12"><CheckCircle size={100} /></div>
            </div>

            <Card className="max-w-lg w-full bg-white text-slate-900 shadow-2xl relative z-10">
                <div className="bg-emerald-500 p-8 flex justify-center text-white">
                    <Rocket size={64} className="animate-bounce" />
                </div>
                <CardContent className="text-center pt-8 pb-8 px-8 space-y-6">
                    <div>
                        <h1 className="text-3xl font-black mb-2 tracking-tight">READY TO SHIP</h1>
                        <p className="text-slate-500 text-lg">All systems verified. You are good to go.</p>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 text-left space-y-2">
                        <p className="text-sm font-semibold text-slate-700">Deployment Checklist:</p>
                        <ul className="text-sm text-slate-600 space-y-1">
                            <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-500" /> Codebase hardened</li>
                            <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-500" /> Input validation active</li>
                            <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-500" /> Schema standardized</li>
                            <li className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-500" /> Tests checks passed</li>
                        </ul>
                    </div>

                    <button
                        onClick={() => window.location.href = 'https://github.com/Lakshmisha8088/job2-s7/deployments'}
                        className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-bold hover:shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                    >
                        <Rocket size={20} /> Initiate Launch Sequence
                    </button>

                    <button onClick={() => navigate('/dashboard')} className="text-slate-400 hover:text-slate-600 text-sm font-medium">
                        Return to Dashboard
                    </button>
                </CardContent>
            </Card>
        </div>
    );
};

export default ShipLocked;
