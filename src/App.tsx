// Import styles of packages that you've installed.
// All packages except `@mantine/hooks` require styles imports
import '@mantine/core/styles.css';
import { MantineProvider } from '@mantine/core';

const App: React.FC = () => {

  return (
    <MantineProvider>
      <div className='container'>
        <h1>This is the main page</h1>
      </div>
    </MantineProvider>
  )
}

export default App
