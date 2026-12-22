import { AttachIcon } from '@ultraviolet/icons/AttachIcon'
import { isNullOrUndefined } from '@ultraviolet/utils'
import { useContext } from 'react'
import { NumberInput } from '../../../components/Data Entry/NumberInput'
import { Stack } from '../../../components/Layout/Stack'
import { Text } from '../../../components/Typography/Text'
import { DisplayPrice } from '../helpers'
import { OrderSummaryContext } from '../Provider'
import type { ItemsType } from '../types'
import { orderSummaryStyle } from '../styles.css'

export const CategoryName = ({ category }: { category: ItemsType }) => {
  const { categoriesPrice } = useContext(OrderSummaryContext)

  const categoryPrice = categoriesPrice[category.category] ?? {
    maxPrice: 0,
    maxPriceWithDiscount: 0,
    timeUnit: 'hours',
    totalPrice: 0,
    totalPriceWithDiscount: 0,
  }

  return !isNullOrUndefined(category.category) ? (
    <Stack alignItems="center" direction="row" justifyContent="space-between" gap={2}>
      {category.additionalInfo ? (
        <Stack alignItems="center" direction="row" gap={1} wrap="wrap">
          <Text as="span" prominence="strong" sentiment="neutral" variant="bodyStrong" oneLine>
            {category.anchor ? (
              <a className={orderSummaryStyle.anchor} href={category.anchor}>
                <AttachIcon className={orderSummaryStyle.anchorIcon({ size: 'medium' })} sentiment="info" />
                {category.category}
              </a>
            ) : (
              category.category
            )}
          </Text>
          <Text as="span" italic sentiment="primary" variant="bodySmall" oneLine>
            {category.additionalInfo}
          </Text>
        </Stack>
      ) : (
        <Text as="span" prominence="strong" sentiment="neutral" variant="bodyStrong" oneLine>
          {category.anchor ? (
            <a className={orderSummaryStyle.anchor} href={category.anchor}>
              <AttachIcon className={orderSummaryStyle.anchorIcon({ size: 'medium' })} sentiment="info" />
              {category.category}
            </a>
          ) : (
            category.category
          )}
        </Text>
      )}
      {category.customContent}
      {category.numberInput ? (
        <NumberInput
          className={orderSummaryStyle.numberInput}
          controls={category.numberInputControls}
          onChange={category.onChangeInput}
          size="small"
          unit={category.numberInputUnit}
          value={category.numberInputValue}
          {...(typeof category.numberInput === 'object' ? category.numberInput : null)}
        />
      ) : null}
      {!(category.customContent || category.numberInput) &&
      categoryPrice.totalPrice === categoryPrice.totalPriceWithDiscount ? (
        <Text
          as="span"
          prominence="strong"
          sentiment="neutral"
          variant="bodyStrong"
          className={orderSummaryStyle.categoryPrice}
        >
          <DisplayPrice beforeOrAfter="after" price={categoryPrice} />
        </Text>
      ) : null}

      {!(category.customContent || category.numberInput) &&
      categoryPrice.totalPrice !== categoryPrice.totalPriceWithDiscount ? (
        <Stack alignItems="center" direction="row" gap={1}>
          <Text
            as="span"
            prominence="weak"
            sentiment="neutral"
            strikeThrough
            variant="bodySmallStrong"
            className={orderSummaryStyle.categoryPrice}
          >
            <DisplayPrice beforeOrAfter="before" price={categoryPrice} />
          </Text>
          <Text
            as="span"
            prominence="strong"
            sentiment="neutral"
            variant="bodyStrong"
            className={orderSummaryStyle.categoryPrice}
          >
            <DisplayPrice beforeOrAfter="after" price={categoryPrice} />
          </Text>
        </Stack>
      ) : null}
    </Stack>
  ) : null
}
