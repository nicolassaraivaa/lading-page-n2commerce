"use client";

import { useFormStatus } from "react-dom";
import { useActionState, useState } from "react";
import { initiateCheckoutAction } from "@/actions/initiate-checkout";
import {
  Loader2,
  Eye,
  EyeOff,
  CheckCircle2,
  Check,
  ChevronRight,
  Store,
  User,
  Mail,
  IdCard,
  ArrowRight,
  ArrowLeft,
  MapPin,
  ShoppingBag,
  Phone,
} from "lucide-react";
import { PatternFormat } from "react-number-format";
import { Input } from "@/components/ui/input";
import { fetchCepData } from "@/helpers/cep";
import { Button } from "../ui/button";
import { toast } from "sonner";

function SubmitButton({ step }: { step: 1 | 2 }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`w-full font-medium py-3 rounded-lg transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed ${
        step === 1
          ? "bg-blue-600 hover:bg-blue-700 text-white"
          : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-900/20"
      }`}
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {step === 1 ? "Processando..." : "Redirecionando para Pagamento..."}
        </>
      ) : (
        <>
          {step === 1 ? "Prosseguir" : "Ir para Pagamento"}
          {step === 1 ? (
            <ArrowRight className="ml-2 w-4 h-4" />
          ) : (
            <ArrowRight className="ml-2 w-4 h-4" />
          )}
        </>
      )}
    </button>
  );
}

export function SetupForm({ priceId }: { priceId: string }) {
  const [step, setStep] = useState<1 | 2>(1);
  /* @ts-ignore */
  const [state, formAction] = useActionState(initiateCheckoutAction, null);

  // Address State
  const [zipCodeValue, setZipCodeValue] = useState("");
  const [isLoadingCep, setIsLoadingCep] = useState(false);
  const [street, setStreet] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [city, setCity] = useState("");
  const [stateValue, setStateValue] = useState("");
  const [residentialNumber, setResidentialNumber] = useState("");

  const [storeData, setStoreData] = useState({
    name: "",
    subdomain: "",
    contactPhone: "",
    contactEmail: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");

  const getPasswordStrength = (pass: string) => {
    let score = 0;
    if (!pass) return 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^a-zA-Z0-9]/.test(pass)) score++; // Special char
    return score;
  };

  const strength = getPasswordStrength(password);

  // Password validation requirements
  const passwordRequirements = [
    { label: "Mínimo de 8 caracteres", met: password.length >= 8 },
    { label: "Um caractere maiúsculo", met: /[A-Z]/.test(password) },
    { label: "Um número", met: /[0-9]/.test(password) },
    { label: "Um caractere especial (#@)", met: /[^a-zA-Z0-9]/.test(password) },
  ];

  const handleCepChange = async (value: string) => {
    const cleanZipCode = value.replace(/\D/g, "");
    setZipCodeValue(value);

    if (cleanZipCode.length === 8) {
      setIsLoadingCep(true);
      const cepData = await fetchCepData(cleanZipCode);

      if (cepData) {
        setStreet(cepData.logradouro || "");
        setNeighborhood(cepData.bairro || "");
        setCity(cepData.localidade || "");
        setStateValue(cepData.uf || "");
      }
      setIsLoadingCep(false);
    }
  };

  const nextStep = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !storeData.name ||
      !storeData.subdomain ||
      !storeData.contactPhone ||
      !storeData.contactEmail ||
      !street ||
      !neighborhood ||
      !city ||
      !stateValue ||
      !zipCodeValue ||
      !residentialNumber
    ) {
      return toast.error("Preencha todos os campos da etapa atual");
    }

    setStep(2);
  };

  return (
    <form action={formAction} className="text-left w-full" autoComplete="off">
      <input type="hidden" name="priceId" value={priceId} />

      {/* Progress Header */}
      <div className="mb-6 px-1">
        <div className="flex justify-between items-end mb-2">
          <span className="text-sm font-medium text-white/80">
            Etapa {step} de 2: {}
            {step === 1 ? "Configuração da Loja" : "Dados do Administrador"}
          </span>
          <span className="text-sm text-white/70">
            {step === 1 ? "0%" : "50%"}
          </span>
        </div>
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)] transition-all duration-700 ease-out rounded-full"
            style={{ width: step === 1 ? "0%" : "50%" }}
          ></div>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-[#1a1f2e] z-10 relative border border-[#2e3545] p-5 sm:p-8 rounded-2xl shadow-xl">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/15 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
        {/* STEP 1: Store Info */}
        <div className={step === 1 ? "block space-y-6" : "hidden"}>
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-blue-500/10 p-2 rounded-lg">
                <Store className="w-5 h-5 text-blue-500" />
              </div>
              <h2 className="text-xl font-bold text-white">
                Configuração da Loja
              </h2>
            </div>
            <p className="text-sm text-gray-400">
              Preencha as informações essenciais para o lançamento da sua loja.
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <label
                htmlFor="storeName"
                className="block text-sm font-medium text-gray-300 mb-1.5"
              >
                Nome da Loja
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  name="storeName"
                  id="storeName"
                  required={step === 1}
                  value={storeData.name}
                  onChange={(e) =>
                    setStoreData({ ...storeData, name: e.target.value })
                  }
                  className="w-full pl-10 pr-4 py-3 bg-[#111521] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white placeholder-gray-500 transition-all"
                  placeholder="Ex: Minha Loja Incrível"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subdomain"
                className="block text-sm font-medium text-gray-300 mb-1.5"
              >
                Subdomínio da Loja
              </label>
              <div className="flex rounded-lg shadow-sm border border-gray-700 bg-[#111521] overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all">
                <span className="inline-flex items-center px-4 bg-gray-800/50 text-gray-400 text-sm border-r border-gray-700 select-none">
                  https://
                </span>
                <input
                  type="text"
                  name="subdomain"
                  id="subdomain"
                  required={step === 1}
                  pattern="[a-z0-9-]+"
                  value={storeData.subdomain}
                  onChange={(e) =>
                    setStoreData({ ...storeData, subdomain: e.target.value })
                  }
                  className="flex-1 min-w-0 block w-full px-4 py-3 bg-[#111521] border-none focus:ring-0 outline-none text-white placeholder-gray-500"
                  placeholder="sualoja"
                />
                <span className="inline-flex items-center px-4 bg-gray-800/50 text-gray-400 text-sm border-l border-gray-700 select-none">
                  .n2commerce.com.br
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1.5">
                Este será o endereço inicial da sua loja.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contactPhone"
                  className="block text-sm font-medium text-gray-300 mb-1.5"
                >
                  Telefone de Contato
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                    <Phone className="w-5 h-5" />
                  </div>
                  <PatternFormat
                    format="(##) #####-####"
                    mask="_"
                    allowEmptyFormatting
                    customInput={Input}
                    name="contactPhone"
                    id="contactPhone"
                    required={step === 1}
                    value={storeData.contactPhone}
                    onValueChange={(v) =>
                      setStoreData({ ...storeData, contactPhone: v.value })
                    }
                    className="w-full h-12.5 pl-10 pr-4 py-3 bg-[#111521] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white placeholder:text-gray-500 transition-all"
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="contactEmail"
                  className="block text-sm font-medium text-gray-300 mb-1.5"
                >
                  E-mail de Contato
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    name="contactEmail"
                    id="contactEmail"
                    required={step === 1}
                    value={storeData.contactEmail}
                    onChange={(e) =>
                      setStoreData({
                        ...storeData,
                        contactEmail: e.target.value,
                      })
                    }
                    className="w-full pl-10 pr-4 py-3 bg-[#111521] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white placeholder-gray-500 transition-all"
                    placeholder="contato@loja.com"
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-800">
              <div className="flex items-center gap-2 mb-6">
                <MapPin className="w-5 h-5 text-blue-500" />
                <h3 className="text-lg font-semibold text-white">
                  Endereço da Loja
                </h3>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="col-span-1">
                    <label
                      htmlFor="zipCode"
                      className="block text-sm font-medium text-gray-300 mb-1.5"
                    >
                      CEP
                    </label>
                    <div className="relative">
                      <PatternFormat
                        format="#####-###"
                        mask="_"
                        allowEmptyFormatting
                        customInput={Input}
                        value={zipCodeValue}
                        onValueChange={(v) => handleCepChange(v.value)}
                        disabled={isLoadingCep}
                        className="w-full px-4 h-12.5 py-3 bg-[#111521] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white placeholder-gray-500 transition-all"
                        placeholder="00000-000"
                      />
                      {isLoadingCep ? (
                        <Loader2 className="absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 animate-spin text-blue-500" />
                      ) : (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute top-1/2 right-3 -translate-y-1/2 text-xs font-semibold text-blue-500 cursor-pointer hover:text-blue-400 hover:bg-transparent"
                          onClick={() => {
                            handleCepChange(zipCodeValue);
                          }}
                        >
                          Buscar
                        </Button>
                      )}
                    </div>
                    <input
                      type="hidden"
                      name="zipCode"
                      value={zipCodeValue.replace(/\D/g, "")}
                    />
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <label
                      htmlFor="street"
                      className="block text-sm font-medium text-gray-300 mb-1.5"
                    >
                      Rua / Logradouro
                    </label>
                    <input
                      type="text"
                      name="street"
                      id="street"
                      required={step === 1}
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      className="w-full px-4 py-3 bg-[#111521] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white placeholder-gray-500 transition-all"
                      placeholder="Av. Paulista"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                  <div className="md:col-span-1">
                    <label
                      htmlFor="number"
                      className="block text-sm font-medium text-gray-300 mb-1.5"
                    >
                      Número
                    </label>
                    <input
                      type="text"
                      name="number"
                      id="number"
                      required={step === 1}
                      className="w-full px-4 py-3 bg-[#111521] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white placeholder-gray-500 transition-all"
                      placeholder="1000"
                      onChange={(e) => setResidentialNumber(e.target.value)}
                    />
                  </div>
                  <div className="md:col-span-1">
                    <label
                      htmlFor="complement"
                      className="text-sm flex items-center gap-1 font-medium text-gray-300 mb-1.5"
                    >
                      Complemento{" "}
                      <span className="text-gray-500">(Opcional)</span>
                    </label>
                    <input
                      type="text"
                      name="complement"
                      id="complement"
                      className="w-full px-4 py-3 bg-[#111521] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white placeholder-gray-500 transition-all"
                      placeholder="Sala 101"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label
                      htmlFor="neighborhood"
                      className="block text-sm font-medium text-gray-300 mb-1.5"
                    >
                      Bairro
                    </label>
                    <input
                      type="text"
                      name="neighborhood"
                      id="neighborhood"
                      required={step === 1}
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      className="w-full px-4 py-3 bg-[#111521] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white placeholder-gray-500 transition-all"
                      placeholder="Bela Vista"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="city"
                      className="block text-sm font-medium text-gray-300 mb-1.5"
                    >
                      Cidade
                    </label>
                    <input
                      type="text"
                      name="city"
                      id="city"
                      required={step === 1}
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-3 bg-[#111521] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white placeholder-gray-500 transition-all"
                      placeholder="São Paulo"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="state"
                      className="block text-sm font-medium text-gray-300 mb-1.5"
                    >
                      Estado
                    </label>
                    <input
                      type="text"
                      name="state"
                      id="state"
                      required={step === 1}
                      value={stateValue}
                      onChange={(e) => setStateValue(e.target.value)}
                      maxLength={2}
                      className="w-full px-4 py-3 bg-[#111521] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white placeholder-gray-500 transition-all uppercase"
                      placeholder="SP"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-800 flex justify-end">
              <button
                onClick={nextStep}
                type="button"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors flex items-center justify-center shadow-lg shadow-blue-900/20"
              >
                Prosseguir <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* STEP 2: Admin Info */}
        <div className={step === 2 ? "block space-y-6" : "hidden"}>
          {/* Saved Store Data Summary - Dark Theme */}
          <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 flex items-start gap-3 mb-6">
            <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-slate-200 font-medium">
                Dados da Loja salvos
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {storeData.name} ({storeData.subdomain}.n2commerce.com.br)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="ml-auto text-xs text-blue-400 hover:text-blue-300 hover:underline"
            >
              Editar
            </button>
          </div>
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-blue-500/10 p-2 rounded-lg">
                <User className="w-5 h-5 text-blue-500" />
              </div>
              <h2 className="text-xl font-bold text-white">
                Dados do Administrador
              </h2>
            </div>
            <p className="text-sm text-gray-400">
              Defina quem será o responsável principal pela gestão da sua loja.
            </p>
          </div>
          <div className="space-y-5">
            <div>
              <label
                htmlFor="adminName"
                className="block text-sm font-medium text-gray-300 mb-1.5"
              >
                Nome Completo
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="adminName"
                  id="adminName"
                  required={step === 2}
                  className="w-full px-4 py-3 bg-[#111521] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white placeholder-gray-500 transition-all"
                  placeholder="Ex: João da Silva"
                />
                <User className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              </div>
            </div>

            <div>
              <label
                htmlFor="adminCpf"
                className="block text-sm font-medium text-gray-300 mb-1.5"
              >
                CPF
              </label>
              <div className="relative">
                <PatternFormat
                  format="###.###.###-##"
                  mask="_"
                  name="adminCpf"
                  id="adminCpf"
                  required={step === 2}
                  className="w-full px-4 py-3 bg-[#111521] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white placeholder-gray-500 transition-all"
                  placeholder="000.000.000-00"
                />
                <IdCard className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              </div>
            </div>

            <div>
              <label
                htmlFor="adminEmail"
                className="block text-sm font-medium text-gray-300 mb-1.5"
              >
                E-mail de Login
              </label>
              <div className="relative">
                <input
                  type="email"
                  name="adminEmail"
                  id="adminEmail"
                  required={step === 2}
                  className="w-full px-4 py-3 bg-[#111521] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white placeholder-gray-500 transition-all"
                  placeholder="seu@email.com"
                />
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label
                  htmlFor="adminPassword"
                  className="block text-sm font-medium text-gray-300"
                >
                  Senha
                </label>
              </div>
              <div className="relative mb-2">
                <input
                  type={showPassword ? "text" : "password"}
                  name="adminPassword"
                  id="adminPassword"
                  required={step === 2}
                  minLength={8}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-[#111521] border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-white placeholder-gray-500 pr-10 transition-all"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-300 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>

              {/* Password Strength Meter */}
              <div className="flex gap-2 h-1.5 mb-3">
                {[1, 2, 3, 4].map((level) => (
                  <div
                    key={level}
                    className={`flex-1 rounded-full transition-all duration-300 ${
                      strength >= level
                        ? strength === 1
                          ? "bg-red-500"
                          : strength === 2
                            ? "bg-orange-500"
                            : strength === 3
                              ? "bg-yellow-400"
                              : "bg-green-500"
                        : "bg-gray-700"
                    }`}
                  />
                ))}
              </div>

              {/* Password Requirements Checklist */}
              <div className="grid grid-cols-2 gap-2">
                {passwordRequirements.map((req, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div
                      className={`w-4 h-4 rounded-full flex items-center justify-center border transition-colors duration-200 ${
                        req.met
                          ? "bg-green-500 border-green-500"
                          : "border-gray-600 bg-transparent"
                      }`}
                    >
                      {req.met && <Check className="w-2.5 h-2.5 text-white" />}
                    </div>
                    <span
                      className={`text-xs transition-colors duration-200 ${
                        req.met ? "text-gray-200" : "text-gray-500"
                      }`}
                    >
                      {req.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {state && state.error && (
            <div className="bg-red-900/20 text-red-200 p-3 rounded-md text-sm border border-red-800 flex items-center gap-2">
              <div className="bg-red-500/10 p-1 rounded-full">⚠️</div>
              {state.error}
            </div>
          )}
          <div className="pt-6 border-t border-gray-800">
            <SubmitButton step={2} />
            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full mt-4 text-gray-400 hover:text-white text-sm transition-colors flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> Voltar para etapa anterior
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
