import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Progress } from '../components/ui/Progress';
import { CheckCircle, AlertTriangle, RotateCcw, Lock, Unlock, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CHECKLIST_ITEMS = [
    { id: 'jd_validation', label: 'JD required validation works', hint: 'Submit empty JD -> Button disabled?' },
    { id: 'short_jd_warning', label: 'Short JD warning shows for <200 chars', hint: 'Type "test" -> Amber warning?' },
    { id: 'skills_extraction', label: 'Skills extraction groups correctly', hint: 'React -> Web, Java -> Languages?' },
    { id: 'round_mapping', label: 'Round mapping changes based on company + skills', hint: 'Google -> Enterprise rounds?' },
    { id: 'score_calc', label: 'Score calculation is deterministic', hint: 'Same JD = Same Score?' },
    { id: 'skill_toggles', label: 'Skill toggles update score live', hint: 'Toggle skill -> Score changes?' },
    { id: 'persistence_refresh', label: 'Changes persist after refresh', hint: 'Refresh -> Data stays?' },
    { id: 'history_load', label: 'History saves and loads correctly', hint: 'Check "Recent Analyses" list.' },
    { id: 'export_copy', label: 'Export buttons copy the correct content', hint: 'Click Copy -> Paste to Notepad.' },
    { id: 'console_errors', label: 'No console errors on core pages', hint: 'F12 -> Console -> Red text?' }
];

const STORAGE_KEY = 'prp_test_checklist';

const TestChecklist = () => {
    const navigate = useNavigate();
    const [checkedItems, setCheckedItems] = useState({});
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            setCheckedItems(JSON.parse(saved));
        }
    }, []);

    useEffect(() => {
        const checkedCount = Object.values(checkedItems).filter(Boolean).length;
        setProgress((checkedCount / CHECKLIST_ITEMS.length) * 100);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedItems));
    }, [checkedItems]);

    const handleToggle = (id) => {
        setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const handleReset = () => {
        if (window.confirm('Reset all test progress?')) {
            setCheckedItems({});
            // Force a small timeout to let react render, though not strictly needed, then alert
            setTimeout(() => alert('Checklist has been reset.'), 10);
        }
    };

    const checkedCount = Object.values(checkedItems).filter(Boolean).length;
    const isComplete = checkedCount === CHECKLIST_ITEMS.length;

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans text-slate-900">
            <div className="max-w-2xl mx-auto space-y-8">

                {/* Header Section */}
                <div>
                    <h1 className="text-3xl font-bold mb-2 text-slate-900">System Verification</h1>
                    <p className="text-slate-600">Complete all checks to unlock the shipping route.</p>
                </div>

                {/* Progress Card */}
                <Card className={`border-l-4 ${isComplete ? 'border-l-emerald-500' : 'border-l-amber-500'}`}>
                    <CardContent className="pt-6">
                        <div className="flex justify-between items-end mb-2">
                            <div>
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    {isComplete ? <CheckCircle className="text-emerald-500" /> : <AlertTriangle className="text-amber-500" />}
                                    {isComplete ? 'All Systems Go' : 'Tests Incomplete'}
                                </h2>
                                <p className="text-sm text-slate-500 mt-1">
                                    {isComplete ? 'Ready for deployment.' : 'Fix issues before shipping.'}
                                </p>
                            </div>
                            <span className="text-2xl font-bold text-slate-900">{checkedCount} / {CHECKLIST_ITEMS.length}</span>
                        </div>
                        <Progress value={progress} className={`h-3 ${isComplete ? 'bg-emerald-100' : 'bg-slate-100'}`} indicatorClassName={isComplete ? 'bg-emerald-500' : 'bg-amber-500'} />
                    </CardContent>
                </Card>

                {/* Checklist */}
                <Card>
                    <CardHeader className="flex flex-row justify-between items-center bg-slate-50/50 pb-4">
                        <CardTitle className="text-lg">Pre-flight Checklist</CardTitle>
                        <button onClick={handleReset} className="text-xs font-semibold text-slate-500 hover:text-red-600 flex items-center gap-1 transition-colors">
                            <RotateCcw size={14} /> Reset
                        </button>
                    </CardHeader>
                    <CardContent className="divide-y divide-slate-100">
                        {CHECKLIST_ITEMS.map((item) => (
                            <div key={item.id} className="py-4 flex items-start gap-4 hover:bg-slate-50/50 p-2 rounded transition-colors -mx-2">
                                <div className="mt-0.5">
                                    <input
                                        type="checkbox"
                                        id={item.id}
                                        checked={!!checkedItems[item.id]}
                                        onChange={() => handleToggle(item.id)}
                                        className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                                    />
                                </div>
                                <div className="flex-1 cursor-pointer" onClick={() => handleToggle(item.id)}>
                                    <label htmlFor={item.id} className={`font-medium cursor-pointer ${checkedItems[item.id] ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                                        {item.label}
                                    </label>
                                    <p className="text-xs text-slate-500 mt-0.5 italic">How: {item.hint}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Navigation Action */}
                <div className="flex justify-end">
                    <button
                        onClick={() => navigate('/prp/08-ship')}
                        className={`px-6 py-3 rounded-lg font-bold flex items-center gap-2 shadow-md transition-all ${isComplete
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700 hover:scale-[1.02]'
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                            }`}
                    >
                        {isComplete ? <Unlock size={18} /> : <Lock size={18} />}
                        {isComplete ? 'Proceed to Ship' : 'Locked: Finish Tests'}
                        {isComplete && <ArrowRight size={18} />}
                    </button>
                </div>

            </div>
        </div>
    );
};

export default TestChecklist;
