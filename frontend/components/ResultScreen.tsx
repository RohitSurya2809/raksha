'use client';

import React from 'react';
import { GuardianResult } from '@/lib/api';

interface ResultScreenProps {
    result: GuardianResult;
}

export default function ResultScreen({ result }: ResultScreenProps) {
    const getSeverityColor = (severity: string) => {
        switch (severity) {
            case 'Low':
                return 'severity-low';
            case 'Moderate':
                return 'severity-moderate';
            case 'High':
                return 'severity-high';
            case 'Critical':
                return 'severity-critical';
            default:
                return 'severity-moderate';
        }
    };

    const getSeverityBgGradient = (severity: string) => {
        switch (severity) {
            case 'Low':
                return 'from-green-400 to-emerald-500';
            case 'Moderate':
                return 'from-yellow-400 to-orange-400';
            case 'High':
                return 'from-orange-400 to-red-400';
            case 'Critical':
                return 'from-red-500 to-red-600';
            default:
                return 'from-blue-400 to-blue-500';
        }
    };

    const diseaseName = result.disease_name || result.pest_name || 'Unknown Issue';

    return (
        <div className="w-full max-w-4xl mx-auto space-y-6 animate-slide-up">
            {/* Header Card */}
            <div className="glass rounded-3xl p-8 shadow-2xl">
                <div className="flex items-start gap-6">
                    {/* Icon */}
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${getSeverityBgGradient(result.severity)} flex items-center justify-center shadow-lg flex-shrink-0`}>
                        <svg
                            aria-hidden="true"
                            className="w-10 h-10 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                            />
                        </svg>
                    </div>

                    {/* Main Info */}
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">{diseaseName}</h2>
                        <div className="flex items-center gap-4 flex-wrap">
                            <span className={`px-4 py-2 rounded-full text-sm font-semibold border-2 ${getSeverityColor(result.severity)}`}>
                                Severity: {result.severity}
                            </span>
                            <span className="text-gray-600">
                                Confidence: <span className="font-bold text-emerald-600">{result.confidence_score}%</span>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Progress Bars */}
                <div className="mt-6 space-y-3">
                    {/* Confidence Bar */}
                    <div>
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>Confidence Level</span>
                            <span className="font-semibold">{result.confidence_score}%</span>
                        </div>
                        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-1000"
                                style={{ width: `${result.confidence_score}%` }}
                            />
                        </div>
                    </div>

                    {/* Affected Area Bar */}
                    <div>
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>Affected Area</span>
                            <span className="font-semibold">{result.affected_area_percentage}%</span>
                        </div>
                        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                            <div
                                className={`h-full bg-gradient-to-r ${getSeverityBgGradient(result.severity)} transition-all duration-1000`}
                                style={{ width: `${result.affected_area_percentage}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Treatment Cards */}
            <div className="grid md:grid-cols-2 gap-6">
                {/* Organic Treatments */}
                <div className="glass rounded-2xl p-6 shadow-xl hover-lift">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-md">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">Organic Solutions</h3>
                    </div>
                    <ul className="space-y-2">
                        {result.organic_protectants.map((treatment, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-700">
                                <span className="text-emerald-500 mt-1">✓</span>
                                <span>{treatment}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Chemical Treatments */}
                <div className="glass rounded-2xl p-6 shadow-xl hover-lift">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center shadow-md">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">Chemical Options</h3>
                    </div>
                    <ul className="space-y-2">
                        {result.chemical_protectants.map((treatment, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-700">
                                <span className="text-blue-500 mt-1">⚗︎</span>
                                <span>{treatment}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Prevention Measures */}
            <div className="glass rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center shadow-md">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Prevention Measures</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                    {result.prevention_measures.map((measure, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-gray-700">
                            <span className="text-purple-500 mt-1">🛡️</span>
                            <span>{measure}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Metadata Footer */}
            <div className="text-center text-sm text-gray-500">
                <p>Analysis by {result.model_name}</p>
                <p className="text-xs mt-1">
                    {new Date(result.analysis_timestamp).toLocaleString()}
                </p>
            </div>
        </div>
    );
}
