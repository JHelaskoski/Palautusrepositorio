import { useState } from 'react'

const Header = () => {
  console.log('header')
  return (
    <div>
      <h1>{"give feedback"}</h1>
    </div>
  )
}

const Statistics = (props) => {
  console.log('statistics')

  if (props.good === 0 && props.neutral === 0 && props.bad === 0) {
    return (
      <div>
        <h1>{"statistics"}</h1>
        <p>No feedback given</p>
      </div>
    )
  }

  return (
    <div>
      <h1>{"statistics"}</h1>
        <table>
          <tbody>
            <StatisticLine text="good" value={props.good} />
            <StatisticLine text="neutral" value={props.neutral} />
            <StatisticLine text="bad" value={props.bad} />

            <StatisticLine text="all" value={props.good + props.neutral + props.bad} />

            <StatisticLine text="average" value={(props.good - props.bad) / (props.good + props.neutral + props.bad)} />

            <StatisticLine text="positive" value={props.good / (props.good + props.neutral + props.bad) * 100} />
          </tbody>
        </table>
    </div>
  )
}

const Button = (props) => {
  console.log('button')
  return (
    <button onClick={props.handleClick}>
      {props.text}
    </button>
  )
}

const StatisticLine = (props) => {
  console.log('statisticline')
  return (
      <tr>
        <td>{props.text}</td>
        <td>{props.value}</td>
      </tr>
  )
}

const App = () => {
  // tallenna napit omaan tilaansa
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const handleGoodClick = () => {
    setGood(good + 1)
  }

  const handleNeutralClick = () => {
    setNeutral(neutral + 1)
  }

  const handleBadClick = () => {
    setBad(bad + 1)
  }


  return (
    <div>
    <div>
    <Header />
    </div>
    <div>
      <Button handleClick={handleGoodClick} text="good" />
      <Button handleClick={handleNeutralClick} text="neutral" />
      <Button handleClick={handleBadClick} text="bad" />
    </div>
    <div>
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
    </div>
  )
}

export default App
