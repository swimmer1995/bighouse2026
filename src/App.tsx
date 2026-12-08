import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <h1>你好，React + TypeScript</h1>
      <p>环境已就绪，可以开始学习了</p>
      <div className="card">
        <button onClick={() => setCount((c) => c + 1)}>
          点击次数：{count}
        </button>
        <p className="hint">试着修改 src/App.tsx，保存后浏览器会自动更新</p>
      </div>
    </div>
  )
}

export default App
