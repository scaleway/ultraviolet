import type { StoryFn } from '@storybook/react-vite'
import { useState } from 'react'
import type { ComponentProps } from 'react'
import { OrderSummary } from '..'
import type { ItemsType } from '../types'

const mockItems = (
  requestsAmount: number,
  setRequestsAmount: (value: number | null) => void,
  requestsAmount2: number,
  setRequestsAmount2: (value: number | null) => void,
) => {
  const categoryNumberOfRequests = {
    category: 'Number of requests',
    numberInput: true,
    numberInputValue: requestsAmount,
    onChangeInput: setRequestsAmount,
  }
  const categoryRequests = {
    category: 'Requests cost',
    subCategories: [
      {
        amount: requestsAmount,
        fixedPrice: true,
        price: 0.00000015,
        priceUnit: 'request',
        title: `${requestsAmount} requests`,
      },
    ],
  }

  const categoryDuration: ItemsType = {
    category: 'Duration',
    subCategories: [
      {
        hidePrice: true,
        numberInput: {
          controls: false,
          value: requestsAmount2,
          unit: 'ms',
          onChange: setRequestsAmount2,
          max: 200,
          min: 10,
        },
        title: 'Choose a duration',
      },
      {
        amount: requestsAmount2,
        fixedPrice: true,
        price: 100,
        title: `Duration: ${requestsAmount2}ms`,
      },
    ],
  }

  return [categoryNumberOfRequests, categoryRequests, categoryDuration]
}

export const NumberInput: StoryFn<ComponentProps<typeof OrderSummary>> = () => {
  const [requestsAmount, setRequestsAmount] = useState(200_000)
  const [requestsAmount2, setRequestsAmount2] = useState(10)

  const onChange = (value: number | null) => {
    setRequestsAmount(value ?? 0)
  }

  const onChange2 = (value: number | null) => {
    setRequestsAmount2(value ?? 0)
  }

  return (
    <OrderSummary
      currency="EUR"
      items={mockItems(requestsAmount, onChange, requestsAmount2, onChange2)}
      localeFormat="en-US"
    />
  )
}

NumberInput.parameters = {
  docs: {
    description: {
      story:
        'Instead of displaying the price of the category, it is possible to add a number input to choose quantities/amount using prop `numberInput` and `onChangeInput`, for both categories and subcategories',
    },
  },
}
