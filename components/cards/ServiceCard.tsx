import Image from "next/image";
import Button from "@/components/common/Button";

type ServiceCardProps = {
  title: string;
  text: string;
  cta: string;
  href: string;
  image: string;
};

export default function ServiceCard({ title, text, cta, href, image }: ServiceCardProps) {
  return (
    <article className="service-card">
      <div className="service-card-content">
        <h3 className="display service-card-title">{title}</h3>
        <p className="service-card-text">{text}</p>
        <Button href={href} variant="outline-light" aria-label={`${cta}: ${title}`}>
          {cta}
        </Button>
      </div>
      <div className="service-card-media">
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 400px"
          className="service-card-image"
        />
      </div>
    </article>
  );
}
