import { useState } from "react"
import { useLogin } from "../hooks/useLogin"
import { type LoginCredentials } from "../types";

function Login(){

    const [credentials, setCredentials] = useState<LoginCredentials>({
        username: '',
        password: ''
    })
    const handleLogin = useLogin();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) =>{
        e.preventDefault();
        handleLogin.mutate(credentials)
    }

    return(
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 shadow-2xl">
      <div className="max-w-md w-full space-y-8 p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold dark:text-white">
            Sign in
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="username" className="block text-sm font-medium dark:text-gray-300">
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                value={credentials.username}
                onChange={(e) => setCredentials({
                    ...credentials, username: e.target.value
                })}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                placeholder="Enter username"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium dark:text-gray-300">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={credentials.password}
                onChange={(e) => setCredentials({
                    ...credentials, password: e.target.value
                })}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                placeholder="Enter password"
              />
            </div>
          </div>

          {handleLogin.isError && (
            <div className="text-red-600 text-sm text-center">
              Login failed. Please check your credentials.
            </div>
          )}

          {handleLogin.isSuccess && (
            <div className="h-5 text-white bg-green-400 text-sm text-center rounded-lg">
              Login successful!
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={handleLogin.isPending}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {handleLogin.isPending ? 'Logging in...' : 'Sign in'}
            </button>
          </div>
        </form>
      </div>
    </div>
    )
}

export default Login