import { FileCode2 } from "lucide-react";

type SystemFileCardProps = {
  id: string;
  label: string;
  title: string;
  description: string;
};

export function SystemFileCard({ id, label, title, description }: SystemFileCardProps) {
  return (
    <article className="system-file" id={id}>
      <FileCode2 size={18} />
      <div>
        <span>{label}</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}
