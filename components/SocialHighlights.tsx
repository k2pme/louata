import { SOCIAL_POSTS } from "@/lib/social";
import SocialCards from "./SocialCards";

/** Sélection serveur de publications : aucun chargement des 50 posts côté client sur l'accueil. */
export default function SocialHighlights({ ids }: { ids: string[] }) {
  const posts = ids
    .map(id => SOCIAL_POSTS.find(p => p.id === id))
    .filter((p): p is (typeof SOCIAL_POSTS)[number] => Boolean(p));
  return <SocialCards posts={posts} />;
}
