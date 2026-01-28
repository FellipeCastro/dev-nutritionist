import { useState } from "react";
import {
    FaInstagram,
    FaWhatsapp,
    FaPhone,
    FaEnvelope,
    FaBars,
    FaTimes,
    FaAppleAlt,
    FaHeartbeat,
    FaWeight,
    FaUtensils,
    FaChartLine,
    FaCalendarCheck,
    FaSeedling,
    FaGlassWhiskey,
    FaRunning,
    FaCheckCircle,
    FaStar,
    FaArrowRight,
    FaQuoteLeft,
    FaFire,
    FaBalanceScale,
    FaLeaf,
    FaWater,
    FaChevronDown,
} from "react-icons/fa";

const App = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [hoveredService, setHoveredService] = useState(null);
    const [imcData, setImcData] = useState({ weight: "", height: "" });
    const [imcResult, setImcResult] = useState(null);

    const phone = "11988887777";

    // Calculadora de IMC
    const calculateIMC = () => {
        const weight = parseFloat(imcData.weight);
        const height = parseFloat(imcData.height) / 100;

        if (weight && height) {
            const imc = weight / (height * height);
            let classification = "";
            let color = "";
            let bgColor = "";

            if (imc < 18.5) {
                classification = "Abaixo do peso";
                color = "text-blue-600";
                bgColor = "bg-blue-50";
            } else if (imc < 24.9) {
                classification = "Peso saudável";
                color = "text-emerald-600";
                bgColor = "bg-emerald-50";
            } else if (imc < 29.9) {
                classification = "Sobrepeso";
                color = "text-amber-600";
                bgColor = "bg-amber-50";
            } else if (imc < 34.9) {
                classification = "Obesidade Grau I";
                color = "text-orange-600";
                bgColor = "bg-orange-50";
            } else if (imc < 39.9) {
                classification = "Obesidade Grau II";
                color = "text-red-600";
                bgColor = "bg-red-50";
            } else {
                classification = "Obesidade Grau III";
                color = "text-red-700";
                bgColor = "bg-red-100";
            }

            setImcResult({
                value: imc.toFixed(1),
                classification,
                color,
                bgColor,
            });
        }
    };

    // Serviços
    const services = [
        {
            id: 1,
            icon: "🏃‍♂️",
            title: "Nutrição Esportiva",
            description:
                "Maximize performance e recuperação com alimentação estratégica",
            gradient: "from-cyan-500 to-blue-500",
            bg: "bg-gradient-to-br from-cyan-50 to-blue-50",
        },
        {
            id: 2,
            icon: "🧠",
            title: "Reeducação Alimentar",
            description:
                "Desenvolva hábitos saudáveis para uma vida equilibrada e sustentável",
            gradient: "from-emerald-500 to-green-500",
            bg: "bg-gradient-to-br from-emerald-50 to-green-50",
        },
        {
            id: 3,
            icon: "❤️",
            title: "Nutrição Clínica",
            description:
                "Controle de condições específicas e prevenção de doenças",
            gradient: "from-rose-500 to-pink-500",
            bg: "bg-gradient-to-br from-rose-50 to-pink-50",
        },
        {
            id: 4,
            icon: "🌱",
            title: "Alimentação Plant-based",
            description:
                "Planos nutricionais completos para dietas vegetariana e vegana",
            gradient: "from-lime-500 to-green-500",
            bg: "bg-gradient-to-br from-lime-50 to-green-50",
        },
    ];

    // Método de trabalho
    const workflow = [
        {
            step: "01",
            title: "Consulta Inicial",
            description: "Avaliação completa do seu perfil e objetivos",
            icon: "📋",
        },
        {
            step: "02",
            title: "Plano Personalizado",
            description: "Elaboração do seu plano alimentar exclusivo",
            icon: "🎯",
        },
        {
            step: "03",
            title: "Acompanhamento",
            description: "Monitoramento constante e ajustes periódicos",
            icon: "📊",
        },
        {
            step: "04",
            title: "Manutenção",
            description: "Consolidação dos hábitos para resultados duradouros",
            icon: "✨",
        },
    ];

    // Depoimentos
    const testimonials = [
        {
            name: "Mariana L.",
            role: "Corredora amadora",
            quote: "Com a nutrição esportiva, melhorei meu tempo na maratona em 15 minutos e recuperação muito mais rápida!",
            results: ["Performance +25%", "Recuperação 40% mais rápida"],
            avatar: "ML",
        },
        {
            name: "Carlos R.",
            role: "Paciente com diabetes",
            quote: "Em 4 meses controle melhor do açúcar no sangue e reduzi a medicação com orientação adequada.",
            results: ["Glicemia controlada", "-30% medicação"],
            avatar: "CR",
        },
        {
            name: "Ana P.",
            role: "Transição vegetariana",
            quote: "Encontrei um plano que respeita minha escolha e me mantém com energia o dia todo, sem deficiências.",
            results: ["Energia constante", "Exames ótimos"],
            avatar: "AP",
        },
    ];

    return (
        <div className="min-h-screen bg-white text-gray-900">
            {/* Header Moderno */}
            <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-white/90 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-linear-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                            <FaLeaf className="text-white text-lg" />
                        </div>
                        <div>
                            <div className="text-xl font-bold text-gray-900">
                                Dra. Sofia Oliveira
                            </div>
                            <div className="text-xs text-emerald-600 font-medium">
                                NUTRICIONISTA • CRN 3/12345
                            </div>
                        </div>
                    </div>

                    <nav className="hidden md:flex items-center gap-8">
                        <a
                            href="#servicos"
                            className="text-gray-700 hover:text-emerald-600 font-medium transition-colors relative group"
                        >
                            Serviços
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 group-hover:w-full transition-all duration-300"></span>
                        </a>
                        <a
                            href="#imc"
                            className="text-gray-700 hover:text-emerald-600 font-medium transition-colors relative group"
                        >
                            Calcular IMC
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 group-hover:w-full transition-all duration-300"></span>
                        </a>
                        <a
                            href="#metodo"
                            className="text-gray-700 hover:text-emerald-600 font-medium transition-colors relative group"
                        >
                            Método
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 group-hover:w-full transition-all duration-300"></span>
                        </a>
                        <a
                            href="#resultados"
                            className="text-gray-700 hover:text-emerald-600 font-medium transition-colors relative group"
                        >
                            Resultados
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 group-hover:w-full transition-all duration-300"></span>
                        </a>
                        <a
                            href={`https://wa.me/${phone}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-linear-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-emerald-200 hover:scale-105 transition-all duration-300"
                        >
                            Agendar Consulta
                        </a>
                    </nav>

                    <button
                        className="md:hidden text-gray-700"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? (
                            <FaTimes size={24} />
                        ) : (
                            <FaBars size={24} />
                        )}
                    </button>
                </div>

                {menuOpen && (
                    <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 md:hidden shadow-lg">
                        <div className="px-6 py-6 space-y-4">
                            <a
                                href="#servicos"
                                className="block text-gray-700 hover:text-emerald-600 py-3 font-medium"
                            >
                                Serviços
                            </a>
                            <a
                                href="#imc"
                                className="block text-gray-700 hover:text-emerald-600 py-3 font-medium"
                            >
                                Calcular IMC
                            </a>
                            <a
                                href="#metodo"
                                className="block text-gray-700 hover:text-emerald-600 py-3 font-medium"
                            >
                                Método
                            </a>
                            <a
                                href="#resultados"
                                className="block text-gray-700 hover:text-emerald-600 py-3 font-medium"
                            >
                                Resultados
                            </a>
                            <a
                                href={`https://wa.me/${phone}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block bg-linear-to-r from-emerald-600 to-teal-600 text-white px-4 py-3 rounded-xl text-center font-medium shadow-md mt-4"
                            >
                                Agendar Consulta
                            </a>
                        </div>
                    </div>
                )}
            </header>

            {/* Hero com Imagem de Fundo */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
                {/* Background com gradiente e imagem */}
                <div className="absolute inset-0 bg-linear-to-br from-emerald-900/95 via-teal-900/90 to-cyan-900/95">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1490818387583-1baba5e638af?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center mix-blend-overlay opacity-30"></div>
                    <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-black/20"></div>
                </div>

                {/* Elementos decorativos */}
                <div className="absolute top-1/4 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

                {/* Conteúdo principal */}
                <div className="relative max-w-6xl mx-auto px-6 text-center z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white mb-8">
                        <FaLeaf className="text-emerald-300" />
                        <span className="text-sm font-medium">
                            NUTRIÇÃO BASEADA EM CIÊNCIA
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                        Transforme sua saúde
                        <br />
                        <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                            através da nutrição
                        </span>
                    </h1>

                    <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-12 leading-relaxed">
                        Nutrição personalizada que vai além da dieta. Desenvolva
                        hábitos sustentáveis, ganhe energia e alcance seus
                        objetivos com prazer e ciência.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
                        <a
                            href={`https://wa.me/${phone}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative overflow-hidden bg-linear-to-r from-emerald-500 to-cyan-500 text-white px-10 py-5 rounded-2xl font-bold text-lg inline-flex items-center justify-center gap-4 hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <div className="absolute inset-0 bg-linear-to-r from-emerald-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <FaCalendarCheck className="text-xl relative z-10" />
                            <span className="relative z-10">
                                AGENDAR CONSULTA
                            </span>
                            <FaArrowRight className="relative z-10 group-hover:translate-x-2 transition-transform" />
                        </a>

                        <a
                            href="#imc"
                            className="bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/20 hover:border-white/30 transition-all duration-300 inline-flex items-center justify-center gap-4"
                        >
                            <FaBalanceScale />
                            CALCULAR IMC GRATUITAMENTE
                        </a>
                    </div>

                    {/* Estatísticas */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                        {[
                            { value: "500+", label: "Pacientes Atendidos" },
                            { value: "8+", label: "Anos de Experiência" },
                            { value: "98%", label: "Satisfação" },
                            { value: "CRN-3", label: "Registro Ativo" },
                        ].map((stat, idx) => (
                            <div
                                key={idx}
                                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6"
                            >
                                <div className="text-3xl font-bold text-white mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-emerald-200 text-sm">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
                    <div className="animate-bounce">
                        <FaChevronDown className="text-white/60 text-2xl" />
                    </div>
                </div>
            </section>

            {/* Calculadora de IMC - Estilo Moderno */}
            <section
                id="imc"
                className="py-24 bg-linear-to-b from-gray-50 to-white"
            >
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-linear-to-r from-emerald-100 to-cyan-100 text-emerald-800 mb-6">
                            <FaBalanceScale className="text-emerald-600" />
                            <span className="font-semibold">
                                CALCULADORA DE IMC
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Comece sua jornada
                            <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-cyan-600">
                                com conhecimento
                            </span>
                        </h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Calcule seu Índice de Massa Corporal e entenda
                            melhor seu estado nutricional atual.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Calculadora */}
                        <div className="lg:col-span-2 bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-3">
                                            <div className="flex items-center gap-2">
                                                <FaWeight className="text-emerald-500" />
                                                Peso (kg)
                                            </div>
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="number"
                                                value={imcData.weight}
                                                onChange={(e) =>
                                                    setImcData({
                                                        ...imcData,
                                                        weight: e.target.value,
                                                    })
                                                }
                                                placeholder="Ex: 68.5"
                                                className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                                            />
                                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                                                kg
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-3">
                                            <div className="flex items-center gap-2">
                                                <FaRunning className="text-emerald-500" />
                                                Altura (cm)
                                            </div>
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="number"
                                                value={imcData.height}
                                                onChange={(e) =>
                                                    setImcData({
                                                        ...imcData,
                                                        height: e.target.value,
                                                    })
                                                }
                                                placeholder="Ex: 175"
                                                className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                                            />
                                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                                                cm
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={calculateIMC}
                                        className="w-full bg-linear-to-r from-emerald-600 to-cyan-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-emerald-200 hover:scale-[1.02] transition-all duration-300"
                                    >
                                        CALCULAR IMC
                                    </button>
                                </div>

                                {/* Resultado */}
                                <div
                                    className={`rounded-2xl p-8 flex flex-col justify-center ${imcResult ? imcResult.bgColor : "bg-linear-to-br from-gray-50 to-gray-100"}`}
                                >
                                    {imcResult ? (
                                        <>
                                            <div className="text-center mb-8">
                                                <div className="text-6xl font-bold mb-2">
                                                    <span
                                                        className={
                                                            imcResult.color
                                                        }
                                                    >
                                                        {imcResult.value}
                                                    </span>
                                                </div>
                                                <div
                                                    className={`text-2xl font-bold mb-4 ${imcResult.color}`}
                                                >
                                                    {imcResult.classification}
                                                </div>
                                                <div className="text-gray-600">
                                                    Índice de Massa Corporal
                                                </div>
                                            </div>

                                            <div className="bg-white/50 rounded-xl p-4 mb-6">
                                                <div className="text-sm text-gray-600 mb-2">
                                                    <span className="font-semibold">
                                                        Interpretação:
                                                    </span>{" "}
                                                    Este é um indicador
                                                    preliminar.
                                                </div>
                                                <div className="text-xs text-gray-500">
                                                    Para uma avaliação completa,
                                                    considere fatores como
                                                    composição corporal, idade e
                                                    nível de atividade.
                                                </div>
                                            </div>

                                            <a
                                                href={`https://wa.me/${phone}?text=Olá! Calculei meu IMC: ${imcResult.value} (${imcResult.classification}). Gostaria de agendar uma avaliação completa.`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center gap-3 bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors shadow-md"
                                            >
                                                <FaCalendarCheck />
                                                Agendar Avaliação
                                            </a>
                                        </>
                                    ) : (
                                        <div className="text-center py-8">
                                            <div className="text-5xl mb-6">
                                                ⚖️
                                            </div>
                                            <h3 className="text-xl font-semibold text-gray-700 mb-4">
                                                Aguardando seus dados
                                            </h3>
                                            <p className="text-gray-500">
                                                Preencha peso e altura para
                                                calcular seu IMC e receber uma
                                                análise preliminar.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Classificação IMC */}
                        <div className="bg-linear-to-br from-emerald-50 to-cyan-50 rounded-3xl p-8 border border-emerald-100">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">
                                Classificação IMC
                            </h3>
                            <div className="space-y-4">
                                {[
                                    {
                                        range: "Abaixo de 18.5",
                                        label: "Abaixo do peso",
                                        color: "bg-blue-100 text-blue-800",
                                    },
                                    {
                                        range: "18.5 - 24.9",
                                        label: "Peso saudável",
                                        color: "bg-emerald-100 text-emerald-800",
                                    },
                                    {
                                        range: "25 - 29.9",
                                        label: "Sobrepeso",
                                        color: "bg-amber-100 text-amber-800",
                                    },
                                    {
                                        range: "30 - 34.9",
                                        label: "Obesidade Grau I",
                                        color: "bg-orange-100 text-orange-800",
                                    },
                                    {
                                        range: "35 - 39.9",
                                        label: "Obesidade Grau II",
                                        color: "bg-red-100 text-red-800",
                                    },
                                    {
                                        range: "Acima de 40",
                                        label: "Obesidade Grau III",
                                        color: "bg-red-200 text-red-900",
                                    },
                                ].map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center justify-between p-4 bg-white/50 rounded-xl"
                                    >
                                        <div>
                                            <div className="font-semibold text-gray-700">
                                                {item.range}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                {item.label}
                                            </div>
                                        </div>
                                        <div
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${item.color}`}
                                        >
                                            IMC
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Serviços - Layout em Cards */}
            <section id="servicos" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Soluções nutricionais
                            <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-cyan-600">
                                para cada objetivo
                            </span>
                        </h2>
                        <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                            Atendimento especializado com abordagem
                            personalizada para atender suas necessidades
                            específicas.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {services.map((service) => (
                            <div
                                key={service.id}
                                className="group relative overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                                onMouseEnter={() =>
                                    setHoveredService(service.id)
                                }
                                onMouseLeave={() => setHoveredService(null)}
                            >
                                <div
                                    className={`absolute top-0 left-0 right-0 h-2 bg-linear-to-r ${service.gradient}`}
                                ></div>

                                <div className="p-8">
                                    <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-500">
                                        {service.icon}
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-600 mb-8 leading-relaxed">
                                        {service.description}
                                    </p>

                                    <a
                                        href={`https://wa.me/${phone}?text=Olá! Gostaria de saber mais sobre ${service.title}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 font-semibold text-emerald-600 group-hover:text-emerald-700 transition-colors"
                                    >
                                        <span>Saiba mais</span>
                                        <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                                    </a>
                                </div>

                                {/* Efeito hover */}
                                <div
                                    className={`absolute inset-0 ${service.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}
                                ></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Método de Trabalho - Timeline Moderna */}
            <section
                id="metodo"
                className="py-24 bg-linear-to-b from-white to-gray-50"
            >
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-linear-to-r from-cyan-100 to-blue-100 text-cyan-800 mb-6">
                            <FaChartLine className="text-cyan-600" />
                            <span className="font-semibold">NOSSO MÉTODO</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Como transformamos
                            <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-600 to-blue-600">
                                sua relação com a comida
                            </span>
                        </h2>
                    </div>

                    <div className="relative">
                        {/* Linha do tempo */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-linear-to-b from-cyan-500 to-blue-500 hidden lg:block"></div>

                        <div className="space-y-12 lg:space-y-0">
                            {workflow.map((step, idx) => (
                                <div
                                    key={idx}
                                    className={`relative lg:flex ${idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-12`}
                                >
                                    {/* Passo */}
                                    <div
                                        className={`flex-1 ${idx % 2 === 0 ? "lg:text-right lg:pr-12" : "lg:pl-12"}`}
                                    >
                                        <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                                            <div className="inline-flex items-center gap-4 mb-6">
                                                <div className="w-16 h-16 bg-linear-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-2xl">
                                                    {step.step}
                                                </div>
                                                <div className="text-3xl">
                                                    {step.icon}
                                                </div>
                                            </div>
                                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                                {step.title}
                                            </h3>
                                            <p className="text-gray-600">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Ponto na linha do tempo */}
                                    <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-white border-4 border-cyan-500 rounded-full z-10 hidden lg:flex items-center justify-center">
                                        <div className="w-4 h-4 bg-cyan-500 rounded-full"></div>
                                    </div>

                                    {/* Espaço vazio para alternância */}
                                    <div className="flex-1 hidden lg:block"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Resultados - Depoimentos */}
            <section id="resultados" className="py-24 bg-white">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-linear-to-r from-emerald-100 to-green-100 text-emerald-800 mb-6">
                            <FaQuoteLeft className="text-emerald-600" />
                            <span className="font-semibold">
                                RESULTADOS REAIS
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Histórias de
                            <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-green-600">
                                transformação
                            </span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, idx) => (
                            <div key={idx} className="group relative">
                                <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                    {/* Avatar e info */}
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="w-16 h-16 bg-linear-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                                            {testimonial.avatar}
                                        </div>
                                        <div>
                                            <div className="font-bold text-gray-900">
                                                {testimonial.name}
                                            </div>
                                            <div className="text-sm text-emerald-600 font-medium">
                                                {testimonial.role}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Quote */}
                                    <div className="relative mb-8">
                                        <FaQuoteLeft className="text-emerald-200 text-3xl absolute -top-2 -left-2" />
                                        <p className="text-gray-700 italic text-lg leading-relaxed pl-8">
                                            "{testimonial.quote}"
                                        </p>
                                    </div>

                                    {/* Resultados */}
                                    <div className="space-y-3">
                                        {testimonial.results.map(
                                            (result, i) => (
                                                <div
                                                    key={i}
                                                    className="flex items-center gap-3"
                                                >
                                                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                                                    <span className="text-sm font-medium text-emerald-700">
                                                        {result}
                                                    </span>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                </div>

                                {/* Efeito de brilho */}
                                <div className="absolute inset-0 bg-linear-to-br from-emerald-500/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="relative py-24 overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-br from-emerald-900 via-teal-900 to-cyan-900">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10"></div>
                </div>

                <div className="relative max-w-4xl mx-auto px-6 text-center">
                    <div className="inline-flex w-24 h-24 bg-linear-to-br from-emerald-500/20 to-cyan-500/20 backdrop-blur-sm rounded-3xl items-center justify-center mb-8 border border-white/10">
                        <FaAppleAlt className="text-white text-3xl" />
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                        Pronto para transformar
                        <br />
                        <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                            sua saúde?
                        </span>
                    </h2>

                    <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto">
                        Agende sua consulta inicial e dê o primeiro passo em
                        direção a uma vida mais saudável, energética e
                        equilibrada.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <a
                            href={`https://wa.me/${phone}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative overflow-hidden bg-linear-to-r from-emerald-500 to-cyan-500 text-white px-12 py-5 rounded-2xl font-bold text-lg inline-flex items-center justify-center gap-4 hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300"
                        >
                            <FaWhatsapp className="text-xl" />
                            AGENDAR PELO WHATSAPP
                            <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                        </a>

                        <a
                            href={`tel:+${phone}`}
                            className="bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white px-12 py-5 rounded-2xl font-bold text-lg hover:bg-white/20 hover:border-white/30 transition-all duration-300 inline-flex items-center justify-center gap-4"
                        >
                            <FaPhone />
                            LIGAR AGORA
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer Moderno */}
            <footer className="bg-gray-900 text-white">
                <div className="max-w-7xl mx-auto px-6 py-16">
                    <div className="grid md:grid-cols-4 gap-12 mb-12">
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 bg-linear-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                                    <FaLeaf className="text-white text-lg" />
                                </div>
                                <div>
                                    <div className="text-xl font-bold">
                                        Dra. Sofia Oliveira
                                    </div>
                                    <div className="text-emerald-300 text-sm font-medium">
                                        NUTRICIONISTA
                                    </div>
                                </div>
                            </div>
                            <p className="text-gray-400 text-sm mb-8">
                                Transformando vidas através da nutrição baseada
                                em ciência e acolhimento humano.
                            </p>
                            <div className="flex gap-4">
                                <a
                                    href="#"
                                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors"
                                >
                                    <FaInstagram />
                                </a>
                                <a
                                    href={`https://wa.me/${phone}`}
                                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors"
                                >
                                    <FaWhatsapp />
                                </a>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-bold text-lg mb-6">Serviços</h4>
                            <ul className="space-y-3">
                                <li>
                                    <a
                                        href="#servicos"
                                        className="text-gray-400 hover:text-emerald-400 transition-colors"
                                    >
                                        Nutrição Esportiva
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#servicos"
                                        className="text-gray-400 hover:text-emerald-400 transition-colors"
                                    >
                                        Reeducação Alimentar
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#servicos"
                                        className="text-gray-400 hover:text-emerald-400 transition-colors"
                                    >
                                        Nutrição Clínica
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#servicos"
                                        className="text-gray-400 hover:text-emerald-400 transition-colors"
                                    >
                                        Plant-based
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-lg mb-6">Contato</h4>
                            <div className="space-y-4">
                                <a
                                    href={`tel:+${phone}`}
                                    className="flex items-center gap-3 text-gray-400 hover:text-emerald-400 transition-colors"
                                >
                                    <FaPhone className="text-emerald-500" />
                                    <span>{phone}</span>
                                </a>
                                <a
                                    href="mailto:contato@sofiaoliveira.com"
                                    className="flex items-center gap-3 text-gray-400 hover:text-emerald-400 transition-colors"
                                >
                                    <FaEnvelope className="text-emerald-500" />
                                    <span>contato@sofiaoliveira.com</span>
                                </a>
                                <div className="text-gray-500 text-sm">
                                    Segunda a Sexta • 8h às 19h
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-bold text-lg mb-6">
                                Credenciais
                            </h4>
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-sm text-gray-400">
                                    <FaCheckCircle className="text-emerald-500" />
                                    CRN-3/12345 Ativo
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-400">
                                    <FaStar className="text-emerald-500" />
                                    Pós-graduada em Nutrição Esportiva
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-400">
                                    <FaHeartbeat className="text-emerald-500" />
                                    Atualização Científica Constante
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 pt-8 text-center">
                        <div className="text-gray-500 text-sm">
                            © {new Date().getFullYear()} Dra. Sofia Oliveira •
                            Nutricionista. Todos os direitos reservados.
                        </div>
                        <div className="text-gray-600 text-xs mt-2">
                            As informações deste site não substituem uma
                            consulta profissional.
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default App;
