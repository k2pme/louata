import Image, { type ImageProps } from "next/image";

type Props = ImageProps & {
  /** Affiche l'image dès son arrivée sans attendre le JS (sans pour autant la précharger). */
  eager?: boolean;
};

/**
 * Image Next.js avec fondu progressif.
 * Les images différées restent masquées tant qu'elles ne sont pas chargées
 * (géré par <ProgressiveImages />), tandis que les images prioritaires restent visibles d'emblée.
 */
export default function ProgressiveImage({ className, preload, loading, eager, ...props }: Props) {
  const visibleNow = Boolean(eager || preload || loading === "eager");
  const classes = `${visibleNow ? "pimg pimg-eager" : "pimg"}${className ? ` ${className}` : ""}`;
  // eslint-disable-next-line jsx-a11y/alt-text -- alt est transmis via props
  return <Image {...props} preload={preload} loading={loading} className={classes} />;
}
