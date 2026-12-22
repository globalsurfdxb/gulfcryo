export type TeamMember = {
  name: string;
  role: string;
  text: string;
  image: string;
  linkedin?: string;
};

export type TeamGroup = {
  title: string;
  members: TeamMember[];
};

export type TeamData = {
  titleOne: string;
  titleTwo?: string;
  description?: string;
  groups: TeamGroup[];
};
