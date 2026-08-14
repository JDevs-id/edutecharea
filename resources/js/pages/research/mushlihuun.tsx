import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowUpRight,
    BookOpen,
    CheckCircle2,
    ChevronRight,
    Code2,
    Database,
    Download,
    ExternalLink,
    FileText,
    GraduationCap,
    Layers3,
    MonitorCheck,
    Quote,
    Smartphone,
    TestTube2,
} from 'lucide-react';

import {
    BrandAmbientStyles,
    SiteAmbientBackground,
    SiteFooter,
    SiteHeader,
} from '@/components/ea/site-chrome';

interface Props {
    thesisPdfUrl: string;
    indonesianManuscriptPdfUrl: string;
    englishManuscriptPdfUrl: string;
}

const metadata = [
    ['Research type', "Bachelor's Thesis / Undergraduate Research"],
    ['Program', 'Informatics Engineering'],
    ['Institution', 'STMIK Widya Pratama Pekalongan'],
    ['Year', '2020'],
    ['Examination', '08 February 2020'],
    ['Research site', 'SMK Muhammadiyah Kajen'],
];

const objectives = [
    'Enable teachers to monitor students’ Qur’an memorization data through a digital system.',
    'Support students during memorization with an Android-based application.',
    'Make memorization submission and record-keeping easier, including outside regular class sessions.',
];

const methodology = [
    {
        icon: Layers3,
        title: 'System development',
        text: 'Waterfall, with requirements definition, system and software design, implementation and unit testing, integration and system testing, and operation and maintenance.',
    },
    {
        icon: BookOpen,
        title: 'Data collection',
        text: 'Observation, interviews, and questionnaires conducted around Qur’an memorization, assessment, and the existing monitoring workflow.',
    },
    {
        icon: TestTube2,
        title: 'System testing',
        text: 'White-box testing, black-box testing, and User Acceptance Testing (UAT) with teachers and students.',
    },
];

const technology = [
    { icon: Smartphone, label: 'Android application' },
    { icon: Code2, label: 'Flutter + Dart' },
    { icon: Database, label: 'Cloud Firestore / NoSQL' },
];

export default function MushlihuunResearch({
    thesisPdfUrl,
    indonesianManuscriptPdfUrl,
    englishManuscriptPdfUrl,
}: Props) {
    return (
        <>
            <Head title="Mushlihuun — Bachelor's Thesis | EdutechArea">
                <meta
                    name="description"
                    content="Bachelor's thesis by Tri Jaya Prasetya on Mushlihuun, an Android-based e-monitoring and support system for Qur’an memorization at SMK Muhammadiyah Kajen."
                />
                <meta
                    property="og:title"
                    content="Mushlihuun — Bachelor's Thesis"
                />
                <meta
                    property="og:description"
                    content="An Android-based e-monitoring and learning support system for Qur’an memorization, developed as an undergraduate thesis in Informatics Engineering."
                />
                <meta property="og:type" content="article" />
                <link
                    rel="canonical"
                    href="https://me.edutecharea.com/research/mushlihuun"
                />
            </Head>

            <BrandAmbientStyles />

            <div className="relative min-h-screen overflow-x-clip bg-[#F6F9FF] text-slate-900 antialiased dark:bg-[#050B18] dark:text-white">
                <SiteAmbientBackground />
                <SiteHeader />

                <main>
                    <section className="relative px-6 pt-32 pb-16 sm:pt-40 sm:pb-20">
                        <div className="mx-auto max-w-6xl">
                            <Link
                                href="/#proyek"
                                className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-sky-300"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to projects
                            </Link>

                            <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
                                <div>
                                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-blue-700 uppercase backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] dark:text-sky-300">
                                        <GraduationCap className="h-3.5 w-3.5" />
                                        Research Archive · 2020
                                    </div>
                                    <h1 className="font-display max-w-5xl text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
                                        Aplikasi Mushlihuun sebagai Sistem
                                        E-Monitoring dan Pendukung Menghafal
                                        Al-Quran Berbasis Android di SMK
                                        Muhammadiyah Kajen
                                    </h1>
                                    <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                                        <span className="font-medium text-slate-800 dark:text-white">
                                            English title:
                                        </span>{' '}
                                        Mushlihuun Application as an
                                        Android-Based E-Monitoring and Support
                                        System for Qur’an Memorization at SMK
                                        Muhammadiyah Kajen.
                                    </p>

                                    {/* <div className="mt-7 flex flex-wrap items-center gap-3">
                                        <a
                                            href={thesisPdfUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition-transform hover:-translate-y-0.5"
                                        >
                                            <FileText className="h-4 w-4" />
                                            Read full thesis
                                            <ArrowUpRight className="h-3.5 w-3.5" />
                                        </a>
                                        <a
                                            href={thesisPdfUrl}
                                            download
                                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/75 px-4 py-2.5 text-sm font-semibold text-slate-700 backdrop-blur-md transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/20 dark:hover:text-white"
                                        >
                                            <Download className="h-4 w-4" />
                                            Download PDF
                                        </a>
                                    </div> */}
                                </div>

                                <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
                                    <p className="text-[11px] font-semibold tracking-[0.2em] text-blue-600 uppercase dark:text-sky-300">
                                        Research identity
                                    </p>
                                    <div className="mt-4 space-y-3">
                                        <div>
                                            <div className="text-xs text-slate-500 dark:text-slate-400">
                                                Author
                                            </div>
                                            <div className="mt-0.5 font-semibold text-slate-900 dark:text-white">
                                                Tri Jaya Prasetya
                                            </div>
                                        </div>
                                        <div>
                                            <div className="text-xs text-slate-500 dark:text-slate-400">
                                                Student ID
                                            </div>
                                            <div className="mt-0.5 font-semibold text-slate-900 dark:text-white">
                                                16.240.0028
                                            </div>
                                        </div>
                                        <div>
                                            <div className="text-xs text-slate-500 dark:text-slate-400">
                                                Supervisors
                                            </div>
                                            <div className="mt-0.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                                                Christian Yulianto Rusli, M.Kom.
                                                · Bambang Ismanto, M.Kom.
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="border-y border-slate-200/70 bg-white/30 px-6 py-16 lg:py-20 dark:border-white/10 dark:bg-white/[0.015]">
                        <div className="mx-auto max-w-6xl">
                            <div className="max-w-3xl">
                                <p className="text-[11px] font-semibold tracking-[0.2em] text-blue-600 uppercase dark:text-sky-300">
                                    Publication manuscripts
                                </p>
                                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight">
                                    Journal-ready versions of the thesis
                                </h2>
                                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
                                    Two manuscript versions are archived here
                                    for publication workflows: Indonesian and
                                    English. Both are adapted from the 2020
                                    undergraduate thesis and retain its research
                                    evidence, methodology, results, and
                                    24-source reference base.
                                </p>
                            </div>

                            <div className="mt-10 grid gap-4 md:grid-cols-2">
                                {[
                                    {
                                        title: 'Manuskrip Bahasa Indonesia',
                                        label: 'Indonesian manuscript',
                                        url: indonesianManuscriptPdfUrl,
                                    },
                                    {
                                        title: 'English Publication Manuscript',
                                        label: 'English manuscript',
                                        url: englishManuscriptPdfUrl,
                                    },
                                ].map((item) => (
                                    <div
                                        key={item.url}
                                        className="group rounded-2xl border border-slate-200/80 bg-white/70 p-6 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03]"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-white/[0.06] dark:text-sky-300">
                                                <FileText className="h-5 w-5" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-[10px] font-semibold tracking-[0.16em] text-slate-400 uppercase dark:text-slate-500">
                                                    {item.label}
                                                </p>
                                                <h3 className="mt-1.5 font-semibold text-slate-900 dark:text-white">
                                                    {item.title}
                                                </h3>
                                                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                                                    Adapted publication
                                                    manuscript based on the
                                                    original 2020 thesis.
                                                </p>
                                            </div>
                                        </div>
                                        <div className="mt-5 flex flex-wrap gap-2">
                                            <a
                                                href={item.url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                                            >
                                                Read PDF
                                                <ArrowUpRight className="h-3.5 w-3.5" />
                                            </a>
                                            <a
                                                href={item.url}
                                                download
                                                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/20"
                                            >
                                                <Download className="h-4 w-4" />
                                                Download
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="px-6 pb-12">
                        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {metadata.map(([label, value]) => (
                                <div
                                    key={label}
                                    className="rounded-2xl border border-slate-200/80 bg-white/60 p-5 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03]"
                                >
                                    <div className="text-[11px] font-semibold tracking-[0.16em] text-slate-400 uppercase dark:text-slate-500">
                                        {label}
                                    </div>
                                    <div className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
                                        {value}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="px-6 py-16 lg:py-20">
                        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
                            <div>
                                <p className="text-[11px] font-semibold tracking-[0.2em] text-blue-600 uppercase dark:text-sky-300">
                                    Abstract
                                </p>
                                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight">
                                    A digital workflow for memorization
                                    monitoring
                                </h2>
                            </div>
                            <div className="relative rounded-3xl border border-slate-200/80 bg-white/70 p-7 shadow-sm backdrop-blur-xl sm:p-9 dark:border-white/10 dark:bg-white/[0.04]">
                                <Quote className="mb-5 h-8 w-8 text-blue-200 dark:text-white/10" />
                                <p className="text-[15px] leading-8 text-slate-700 dark:text-slate-300">
                                    The study developed Mushlihuun as a system
                                    to facilitate teachers and students in
                                    monitoring Qur’an surah memorization and to
                                    support the memorization process through an
                                    Android-based application. The research
                                    addressed difficulties in keeping
                                    memorization records, monitoring students’
                                    progress, and supporting students who
                                    experienced challenges and low motivation in
                                    memorizing longer surahs. The system was
                                    developed using the Waterfall model, with
                                    data collected through observation,
                                    interviews, and questionnaires. Testing
                                    covered white-box testing, black-box
                                    testing, and User Acceptance Testing (UAT).
                                    The thesis concludes that the application
                                    fulfilled its intended e-monitoring and
                                    memorization-support functions and made the
                                    existing workflow easier for users.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="border-y border-slate-200/70 bg-white/30 px-6 py-16 lg:py-20 dark:border-white/10 dark:bg-white/[0.015]">
                        <div className="mx-auto max-w-6xl">
                            <div className="max-w-2xl">
                                <p className="text-[11px] font-semibold tracking-[0.2em] text-blue-600 uppercase dark:text-sky-300">
                                    Research problem
                                </p>
                                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight">
                                    From paper-based monitoring to a connected
                                    workflow
                                </h2>
                                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
                                    The thesis describes an existing process in
                                    which students used paper memorization
                                    records and submitted memorization
                                    periodically. The study identified
                                    difficulties for teachers in maintaining
                                    up-to-date records and difficulties for
                                    students in memorization and motivation.
                                </p>
                            </div>

                            <div className="mt-10 grid gap-4 md:grid-cols-3">
                                {objectives.map((item, index) => (
                                    <div
                                        key={index}
                                        className="rounded-2xl border border-slate-200/80 bg-white/70 p-6 dark:border-white/10 dark:bg-white/[0.03]"
                                    >
                                        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-white/[0.06] dark:text-sky-300">
                                            <CheckCircle2 className="h-5 w-5" />
                                        </div>
                                        <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                                            {item}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="px-6 py-16 lg:py-20">
                        <div className="mx-auto max-w-6xl">
                            <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
                                <div>
                                    <p className="text-[11px] font-semibold tracking-[0.2em] text-blue-600 uppercase dark:text-sky-300">
                                        Methodology
                                    </p>
                                    <h2 className="font-display mt-3 text-3xl font-bold tracking-tight">
                                        How the system was researched and
                                        evaluated
                                    </h2>
                                </div>
                                <div className="space-y-4">
                                    {methodology.map(
                                        ({ icon: Icon, title, text }) => (
                                            <div
                                                key={title}
                                                className="flex gap-4 rounded-2xl border border-slate-200/80 bg-white/65 p-5 dark:border-white/10 dark:bg-white/[0.03]"
                                            >
                                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/15 to-sky-400/10 text-blue-600 ring-1 ring-blue-100 dark:text-sky-300 dark:ring-white/10">
                                                    <Icon className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-slate-900 dark:text-white">
                                                        {title}
                                                    </h3>
                                                    <p className="mt-1.5 text-sm leading-6 text-slate-600 dark:text-slate-400">
                                                        {text}
                                                    </p>
                                                </div>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="px-6 pb-16 lg:pb-20">
                        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-blue-900/10 bg-gradient-to-br from-[#EAF1FF] via-white to-[#F6F9FF] p-8 sm:p-10 dark:border-white/10 dark:from-[#0A1A3E] dark:via-[#081633] dark:to-[#050B18]">
                            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                                <div>
                                    <p className="text-[11px] font-semibold tracking-[0.2em] text-blue-600 uppercase dark:text-sky-300">
                                        Technology & artifact
                                    </p>
                                    <h2 className="font-display mt-3 text-3xl font-bold tracking-tight">
                                        An educational technology prototype
                                    </h2>
                                    <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
                                        The implementation was built as an
                                        Android application using Flutter and
                                        Dart, connected to a NoSQL database
                                        through Cloud Firestore. The thesis
                                        documents system design, interface
                                        sketches, repository setup, database
                                        collections, implementation, and testing
                                        evidence.
                                    </p>
                                </div>
                                <div className="grid gap-3">
                                    {technology.map(({ icon: Icon, label }) => (
                                        <div
                                            key={label}
                                            className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/70 px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]"
                                        >
                                            <Icon className="h-5 w-5 text-blue-600 dark:text-sky-300" />
                                            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                                                {label}
                                            </span>
                                        </div>
                                    ))}
                                    <a
                                        href={thesisPdfUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-2 inline-flex items-center justify-between rounded-xl border border-blue-200 bg-white/80 px-4 py-3 text-sm font-semibold text-blue-700 transition-colors hover:border-blue-400 dark:border-white/10 dark:bg-white/[0.04] dark:text-sky-300 dark:hover:border-white/20"
                                    >
                                        <span className="inline-flex items-center gap-2">
                                            <MonitorCheck className="h-4 w-4" />{' '}
                                            Thesis document
                                        </span>
                                        <ExternalLink className="h-4 w-4" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="px-6 pb-24">
                        <div className="mx-auto max-w-6xl border-t border-slate-200 pt-10 dark:border-white/10">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                        Permanent research link
                                    </p>
                                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                        me.edutecharea.com/research/mushlihuun
                                    </p>
                                </div>
                                <a
                                    href={thesisPdfUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 dark:text-sky-300 dark:hover:text-white"
                                >
                                    Open thesis PDF
                                    <ChevronRight className="h-4 w-4" />
                                </a>
                            </div>
                        </div>
                    </section>
                </main>

                <SiteFooter />
            </div>
        </>
    );
}
