import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { CheckCircle, Circle, ExternalLink, Copy, Rocket, Award } from 'lucide-react';

const BUILD_STEPS = [
    { id: 'setup', label: 'Project Setup & Architecture' },
    { id: 'extraction', label: 'Skill Extraction Engine' },
    { id: 'mapping', label: 'Round Mapping Logic' },
    { id: 'persistence', label: 'History Persistence Layer' },
    { id: 'scoring', label: 'Interactive Scoring System' },
    { id: 'intel', label: 'Company Intel Heuristics' },
    { id: 'hardening', label: 'Input Validation & Hardening' },
    { id: 'verification', label: 'Verification System Implementation' }
];

const ProofPage = () => {
    const [steps, setSteps] = useState({});
    const [links, setLinks] = useState({ lovable: '', github: '', deployed: '' });
    const [testsPassed, setTestsPassed] = useState(false);
    const [status, setStatus] = useState('In Progress');

    // Load Data
    useEffect(() => {
        const savedSteps = localStorage.getItem('prp_build_steps');
        if (savedSteps) setSteps(JSON.parse(savedSteps));

        const savedLinks = localStorage.getItem('prp_final_submission');
        if (savedLinks) setLinks(JSON.parse(savedLinks));

        // Check Tests Status
        const checklist = JSON.parse(localStorage.getItem('prp_test_checklist') || '{}');
        const passedCount = Object.values(checklist).filter(Boolean).length;
        setTestsPassed(passedCount === 10);
    }, []);

    // Save Data & Calc Status
    useEffect(() => {
        localStorage.setItem('prp_build_steps', JSON.stringify(steps));
        localStorage.setItem('prp_final_submission', JSON.stringify(links));

        const allStepsDocs = Object.values(steps).filter(Boolean).length === 8;
        const allLinksValid = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deployed);

        if (allStepsDocs && allLinksValid && testsPassed) {
            setStatus('Shipped');
        } else {
            setStatus('In Progress');
        }
    }, [steps, links, testsPassed]);

    const isValidUrl = (url) => {
        try {
            new URL(url);
            return true;
        } catch (_) {
            return false;
        }
    };

    const handleStepToggle = (id) => {
        setSteps(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const copyFinalSubmission = () => {
        const text = `------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deployed}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`;
        navigator.clipboard.writeText(text);
        alert('Final Submission copied to clipboard!');
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans text-slate-900">
            <div className="max-w-4xl mx-auto space-y-8">

                {/* Header with Status Badge */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Proof of Work</h1>
                        <p className="text-slate-600">Document your build process and ship your product.</p>
                    </div>
                    <div className={`px-6 py-2 rounded-full font-bold text-lg flex items-center gap-2 shadow-sm ${status === 'Shipped' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-slate-200 text-slate-600'
                        }`}>
                        {status === 'Shipped' ? <Rocket size={24} /> : <Circle size={24} />}
                        {status}
                    </div>
                </div>

                {/* Completion Message */}
                {status === 'Shipped' && (
                    <Card className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-0 shadow-xl">
                        <CardContent className="p-8 text-center space-y-4">
                            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Award size={32} className="text-white" />
                            </div>
                            <h2 className="text-2xl font-bold">You built a real product.</h2>
                            <p className="text-lg opacity-90 max-w-2xl mx-auto">
                                Not a tutorial. Not a clone. A structured tool that solves a real problem.
                                <br />This is your proof of work.
                            </p>
                        </CardContent>
                    </Card>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Col: Build Steps */}
                    <Card>
                        <CardHeader>
                            <CardTitle>1. Build Steps ({Object.values(steps).filter(Boolean).length}/8)</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {BUILD_STEPS.map(step => (
                                <div key={step.id}
                                    onClick={() => handleStepToggle(step.id)}
                                    className={`p-3 rounded-lg border cursor-pointer transition-all flex items-center gap-3 ${steps[step.id] ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-white border-slate-200 hover:border-indigo-300'
                                        }`}
                                >
                                    {steps[step.id] ? <CheckCircle size={20} className="text-emerald-500" /> : <Circle size={20} className="text-slate-300" />}
                                    <span className="font-medium">{step.label}</span>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    {/* Right Col: Artifacts & Export */}
                    <div className="space-y-8">
                        {/* Links Form */}
                        <Card>
                            <CardHeader>
                                <CardTitle>2. Project Artifacts</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Lovable Project Link <span className="text-red-500">*</span></label>
                                    <input
                                        type="text"
                                        className="w-full p-2 border border-slate-200 rounded focus:ring-2 focus:ring-primary outline-none"
                                        placeholder="https://lovable.dev/..."
                                        value={links.lovable}
                                        onChange={e => setLinks({ ...links, lovable: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">GitHub Repository <span className="text-red-500">*</span></label>
                                    <input
                                        type="text"
                                        className="w-full p-2 border border-slate-200 rounded focus:ring-2 focus:ring-primary outline-none"
                                        placeholder="https://github.com/..."
                                        value={links.github}
                                        onChange={e => setLinks({ ...links, github: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Live Deployment <span className="text-red-500">*</span></label>
                                    <input
                                        type="text"
                                        className="w-full p-2 border border-slate-200 rounded focus:ring-2 focus:ring-primary outline-none"
                                        placeholder="https://name.github.io/..."
                                        value={links.deployed}
                                        onChange={e => setLinks({ ...links, deployed: e.target.value })}
                                    />
                                </div>
                                {!testsPassed && (
                                    <div className="p-3 bg-red-50 text-red-600 text-sm rounded flex items-center gap-2">
                                        <Circle size={14} />
                                        Warning: 10/10 Verification Tests required.
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Export Action */}
                        <Card className="bg-slate-900 text-white">
                            <CardContent className="p-6">
                                <h3 className="font-bold text-lg mb-2">Final Submission</h3>
                                <p className="text-slate-400 text-sm mb-4">
                                    Generate the official submission text format for your project.
                                    Button enables when "Shipped".
                                </p>
                                <button
                                    onClick={copyFinalSubmission}
                                    disabled={status !== 'Shipped'}
                                    className="w-full py-3 bg-white text-slate-900 rounded-lg font-bold hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors"
                                >
                                    <Copy size={18} /> Copy Final Submission
                                </button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProofPage;
