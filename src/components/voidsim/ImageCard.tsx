import { motion } from "framer-motion";

interface ImageCardProps {
  src: string;
  alt: string;
  caption: string;
}

const ImageCard = ({ src, alt, caption }: ImageCardProps) => {
  return (
    <motion.figure
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="surface-card my-10 overflow-hidden rounded-2xl p-5"
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        width={800}
        height={450}
        className="w-full rounded-xl object-cover shadow-lg shadow-primary/10"
      />
      <figcaption className="mt-4 text-center text-sm font-medium italic text-primary">
        {caption}
      </figcaption>
    </motion.figure>
  );
};

export default ImageCard;
