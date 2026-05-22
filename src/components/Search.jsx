import { useDispatch, useSelector } from 'react-redux';
import { changeSearchField } from '../store/actions/actionCreators';

function Search() {
  const dispatch = useDispatch();
  const { items, loading, error, search } = useSelector((state) => state.skills);

  const handleSearchChange = (e) => {
    dispatch(changeSearchField(e.target.value));
  };

  const showPlaceholder = !search || search.trim() === '';
  const showError = error && !loading;
  const showLoading = loading;
  const showResults = !loading && !error && items.length > 0;
  const showNoResults = !loading && !error && search.trim() !== '' && items.length === 0;

  return (
    <div className="skills-container">
      <input
        type="search"
        className="search-input"
        placeholder="Enter skill name"
        value={search}
        onChange={handleSearchChange}
        autoFocus
      />
      
      <div className="results">
        {showPlaceholder && (
          <div className="placeholder">Type something to search...</div>
        )}
        
        {showLoading && (
          <div className="loading">
            <span className="spinner"></span>
            searching...
          </div>
        )}
        
        {showError && (
          <div className="error">Error occurred: {error}</div>
        )}
        
        {showResults && (
          <ul className="skills-list">
            {items.map((skill) => (
              <li key={skill.id} className="skill-item">
                {skill.name}
              </li>
            ))}
          </ul>
        )}
        
        {showNoResults && (
          <div className="no-results">Nothing found</div>
        )}
      </div>
    </div>
  );
}

export default Search;