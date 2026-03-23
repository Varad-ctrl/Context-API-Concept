import './App.css'
import Login from './components/Login'
import Profile from './components/Profile'
import UserContextProvider from './context/UserContextProvider'


function App() {
  // const [count, setCount] = useState(0)

  return (
    <UserContextProvider>
      {/* <h4 className='text-center mt-10'>React Context API Crash Course</h4> */}
      <Login />
      <Profile />
    </UserContextProvider>
  )
}

export default App
