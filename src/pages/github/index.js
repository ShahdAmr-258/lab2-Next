import styles from '@/styles/Github.module.css';

export default function GitHubPage({ repos }) {
  return (
    <div className={styles.tableContainer}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
        GitHub Repositories (Public API)
      </h1>
      
      <table className={styles.customTable}>
        <thead>
          <tr>
            <th>Repository Name</th>
            <th>Language</th>
            <th>Stars</th>
            <th>Link</th>
          </tr>
        </thead>
        <tbody>
          {repos.map((repo) => (
            <tr key={repo.id}>
              <td>{repo.name}</td>
              <td>
                
                <span style={{ 
                  backgroundColor: '#e7f3ff', 
                  padding: '4px 8px', 
                  borderRadius: '5px',
                  fontSize: '0.9rem' 
                }}>
                  {repo.language || 'Plain Text'}
                </span>
              </td>
              <td> {repo.stargazers_count}</td>
              <td>
                <a 
                  href={repo.html_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ color: '#0070f3', fontWeight: 'bold' }}
                >
                  View Repo
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


export async function getServerSideProps() {
  try {
  
    const res = await fetch('https://api.github.com/users/vercel/repos?sort=updated&per_page=10');
    
    if (!res.ok) {
      throw new Error('Failed to fetch repos');
    }
    
    const repos = await res.json();

    return {
      props: {
        repos,
      },
    };
  } catch (error) {
    console.error(error);
    return {
      props: {
        repos: [],
      },
    };
  }
}