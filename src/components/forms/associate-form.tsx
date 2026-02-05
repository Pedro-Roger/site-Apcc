"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AssociateFormData, associateSchema } from "@/lib/zod";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DocumentType, FarmingScale, PaymentMethod } from "@prisma/client";

export function AssociateForm() {
  const [documents, setDocuments] = useState<Array<{ url: string; type: DocumentType }>>(
    [],
  );
  const [result, setResult] = useState<string>();
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<AssociateFormData>({
    resolver: zodResolver(associateSchema),
    defaultValues: {
      farmingScale: FarmingScale.MEDIO,
      paymentMethod: PaymentMethod.PIX,
      documents: [],
    },
  });

  const onSubmit = handleSubmit((data) => {
    startTransition(async () => {
      const payload = { ...data, documents };
      const response = await fetch("/api/associates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setResult("Cadastro enviado com sucesso! Verifique o WhatsApp.");
      } else {
        const json = await response.json();
        setResult(json.message ?? "Erro ao enviar.");
      }
    });
  });

  function handleFakeUpload() {
    const fakeDoc = {
      url: `https://files.apcc.org/nfe/${Date.now()}.pdf`,
      type: DocumentType.NFE,
    };
    const updated = [...documents, fakeDoc].slice(0, 3);
    setDocuments(updated);
    setValue("documents", updated as AssociateFormData["documents"], { shouldValidate: true });
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur"
    >
      <div>
        <h2 className="text-2xl font-semibold text-white">Dados do produtor</h2>
        <p className="text-sm text-white/70">
          Informe seus dados e anexe três notas fiscais dos últimos três meses.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Nome completo" error={errors.fullName?.message}>
          <input {...register("fullName")} placeholder="Ex: Maria Souza" />
        </Field>
        <Field label="CPF" error={errors.cpf?.message}>
          <input {...register("cpf")} placeholder="000.000.000-00" />
        </Field>
        <Field label="E-mail" error={errors.email?.message}>
          <input {...register("email")} placeholder="email@exemplo.com" />
        </Field>
        <Field label="WhatsApp" error={errors.whatsapp?.message}>
          <input {...register("whatsapp")} placeholder="(85) 99999-0000" />
        </Field>
        <Field label="Cidade" error={errors.city?.message}>
          <input {...register("city")} placeholder="Fortaleza" />
        </Field>
        <Field label="Estado" error={errors.state?.message}>
          <input {...register("state")} placeholder="CE" maxLength={2} />
        </Field>
        <Field label="Nome da fazenda" error={errors.farmName?.message}>
          <input {...register("farmName")} placeholder="Fazenda Azul" />
        </Field>
        <Field label="Área de viveiros (ha)" error={errors.pondAreaHa?.message}>
          <input type="number" step="0.1" {...register("pondAreaHa", { valueAsNumber: true })} />
        </Field>
        <Field label="Lâmina d'água (ha)" error={errors.waterSheetHa?.message}>
          <input
            type="number"
            step="0.1"
            {...register("waterSheetHa", { valueAsNumber: true })}
          />
        </Field>
        <Field label="Porte" error={errors.farmingScale?.message}>
          <select {...register("farmingScale")}>
            {Object.values(FarmingScale).map((scale) => (
              <option key={scale}>{scale}</option>
            ))}
          </select>
        </Field>
        <Field label="Forma de pagamento" error={errors.paymentMethod?.message}>
          <select {...register("paymentMethod")}>
            {Object.values(PaymentMethod).map((method) => (
              <option key={method}>{method}</option>
            ))}
          </select>
        </Field>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-white">
              Notas fiscais (mínimo 3 dos últimos 3 meses)
            </p>
            <p className="text-xs text-white/60">
              Upload real será integrado ao storage seguro; no protótipo usamos links simulados.
            </p>
          </div>
          <Button type="button" variant="ghost" onClick={handleFakeUpload}>
            Simular upload
          </Button>
        </div>
        <ul className="space-y-2 text-sm text-white/80">
          {documents.map((doc, index) => (
            <li key={doc.url} className="flex items-center justify-between rounded-2xl bg-black/30 px-4 py-3">
              NF {index + 1} · {doc.url}
            </li>
          ))}
        </ul>
        {errors.documents && (
          <p className="text-sm text-rose-400">{errors.documents.message as string}</p>
        )}
      </div>

      <Button type="submit" disabled={isPending} className="w-full md:w-auto">
        {isPending ? "Enviando..." : "Enviar cadastro para validação"}
      </Button>

      {result && <p className="text-sm text-emerald-300">{result}</p>}
    </form>
  );
}

function Field({
  label,
  children,
  error,
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <label className="space-y-2 text-sm text-white">
      {label}
      <div
        className={cn(
          "rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white",
          error && "border-rose-400/60",
        )}
      >
        {children}
      </div>
      {error && <span className="text-xs text-rose-400">{error}</span>}
    </label>
  );
}

