import {
  CHANGE_SEARCH_FIELD,
  SEARCH_SKILLS_REQUEST,
  SEARCH_SKILLS_SUCCESS,
  SEARCH_SKILLS_FAILURE
} from './actionTypes';

export const changeSearchField = (search) => ({
  type: CHANGE_SEARCH_FIELD,
  payload: search
});

export const searchSkillsRequest = () => ({
  type: SEARCH_SKILLS_REQUEST
});

export const searchSkillsSuccess = (items) => ({
  type: SEARCH_SKILLS_SUCCESS,
  payload: items
});

export const searchSkillsFailure = (error) => ({
  type: SEARCH_SKILLS_FAILURE,
  payload: error
});