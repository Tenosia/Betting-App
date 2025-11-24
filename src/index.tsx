import React from 'react'
import ReactDOM from 'react-dom'
import {Provider} from 'react-redux'
import App from './Components/App'
import {ReduxStore} from './store/configureStore'

ReactDOM.render(
  <Provider store={ReduxStore}>
    <App />
  </Provider>,
  document.getElementById('root')
)
