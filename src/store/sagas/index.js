import { call, put, takeLatest, delay } from 'redux-saga/effects';
import { CHANGE_SEARCH_FIELD, SEARCH_SKILLS_SUCCESS, SEARCH_SKILLS_FAILURE } from '../actions/actionTypes';
import { searchSkillsRequest, searchSkillsSuccess, searchSkillsFailure } from '../actions/actionCreators';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:7070/api/search';

function* fetchSkills(action) {
  const searchText = action.payload;
  
  if (!searchText || searchText.trim() === '') {
    yield put(searchSkillsSuccess([]));
    return;
  }
  
  yield put(searchSkillsRequest());
  
  try {
    yield delay(500);
    
    const response = yield call(fetch, `${API_URL}?q=${encodeURIComponent(searchText)}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    
    const data = yield response.json();
    yield put(searchSkillsSuccess(data));
  } catch (error) {
    yield put(searchSkillsFailure(error.message));
  }
}

function* skillsSaga() {
  yield takeLatest(CHANGE_SEARCH_FIELD, fetchSkills);
}

export default skillsSaga;