export type Topic = {
  id: string;
  parentId: string | null;
  name: string;
  slug: string;
  description: string | null;
  children?: Topic[];
};
