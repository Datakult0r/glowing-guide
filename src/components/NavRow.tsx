import { ChevronRight } from "lucide-react";

type NavRowProps = {
  label: string;
  target: string;
  code: string;
};

export function NavRow({ label, target, code }: NavRowProps) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <a className="nav-row" href={`#${target}`} onClick={handleClick}>
      <span className="nav-accent" />
      <span className="nav-code">{code}</span>
      <span>{label}</span>
      <ChevronRight className="nav-chevron" size={15} />
    </a>
  );
}
