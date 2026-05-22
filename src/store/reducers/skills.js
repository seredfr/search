import {
  CHANGE_SEARCH_FIELD,
  SEARCH_SKILLS_REQUEST,
  SEARCH_SKILLS_SUCCESS,
  SEARCH_SKILLS_FAILURE
} from '../actions/actionTypes';

const initialState = {
  items: [],
  loading: false,
  error: null,
  search: ''
};

const skillsReducer = (state = initialState, action) => {
  switch (action.type) {
    case CHANGE_SEARCH_FIELD:
      return {
        ...state,
        search: action.payload,
        items: [],
        error: null
      };
    
    case SEARCH_SKILLS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
    
    case SEARCH_SKILLS_SUCCESS:
      return {
        ...state,
        loading: false,
        items: action.payload
      };
    
    case SEARCH_SKILLS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
    
    default:
      return state;
  }
};

export default skillsReducer;