import { ArrowUpRight } from "lucide-react";

type BuyButtonProps = {
  label: string;
};

export function BuyButton({ label }: BuyButtonProps) {
  return (
    <a className="buy-button" href="#">
      <span />
      {label}
      <small>Acquire</small>
      <ArrowUpRight size={16} />
    </a>
  );
}
