"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CircleQuestionMark, MessageCircle } from "lucide-react";

export function HelpDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="text-sm text-white/70 flex items-center gap-2 hover:underline cursor-pointer transition-colors hover:text-white">
          <CircleQuestionMark className="w-4 h-4" /> Precisa de ajuda?
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-[#1a1f2e] border-[#2e3545] text-white px-10">
        <DialogHeader className="mt-4">
          <DialogTitle className="text-xl text-center">
            Precisa de ajuda com a configuração?
          </DialogTitle>
          <DialogDescription className="text-gray-400 text-center">
            O mais recomendado é falar com um especialista para te orientar
            nesta etapa importante.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 mt-5">
          <Button
            asChild
            className="w-full bg-green-600 hover:bg-green-700 text-white gap-2 h-12 text-base shadow-lg shadow-green-900/20"
          >
            <a
              href="https://wa.me/5514996661883?text=Ol%C3%A1%2C%20estou%20precisando%20de%20ajuda%20na%20etapa%20de%20configura%C3%A7%C3%A3o%20da%20loja."
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-5 h-5" />
              Falar com Especialista no WhatsApp
            </a>
          </Button>
        </div>
        <DialogFooter className="sm:justify-start mb-5">
          <DialogClose asChild>
            <Button variant="link" className="w-full text-white/80">
              <ArrowLeft className="w-4 h-4" /> Voltar e continuar configurando
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
