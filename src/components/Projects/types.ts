import { Dispatch, SetStateAction } from 'react';
import { ProjectModalState } from '../../types/portfolio';

export type ProjectFilter = 'all' | 'web' | 'mobile';

export interface ProjectsProps {
  setOpenModal: Dispatch<SetStateAction<ProjectModalState>>;
}
