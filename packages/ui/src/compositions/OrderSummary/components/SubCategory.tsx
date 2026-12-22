import { AttachIcon } from '@ultraviolet/icons/AttachIcon'
import { isNullOrUndefined } from '@ultraviolet/utils'
import { NumberInput } from '../../../components/Data Entry/NumberInput'
import { Stack } from '../../../components/Layout/Stack'
import { Text } from '../../../components/Typography/Text'
import type { SubCategoryType } from '../types'
import { SubCategoryPrice } from './SubCategoryPrice'
import { orderSummaryStyle } from '../styles.css'

export const SubCategory = ({ subCategory }: { subCategory: SubCategoryType }) => (
  <Stack direction="column" gap={1}>
    <Stack alignItems="center" direction="row" justifyContent="space-between" gap={2}>
      {subCategory.additionalInfo || subCategory.icon ? (
        <Stack alignItems="center" direction="row" gap={1} wrap="wrap">
          {subCategory.icon}
          <Text as="span" prominence="strong" sentiment="neutral" variant="bodySmallStrong" oneLine>
            {subCategory.anchor ? (
              <a className={orderSummaryStyle.anchor} href={subCategory.anchor}>
                <AttachIcon className={orderSummaryStyle.anchorIcon({ size: 'small' })} sentiment="info" />
                {subCategory.title}
              </a>
            ) : (
              subCategory.title
            )}
          </Text>
          <Text as="span" italic sentiment="primary" variant="bodySmall">
            {subCategory.additionalInfo}
          </Text>
        </Stack>
      ) : (
        <Text as="span" prominence="strong" sentiment="neutral" variant="bodySmallStrong" oneLine>
          {subCategory.anchor ? (
            <a className={orderSummaryStyle.anchor} href={subCategory.anchor}>
              <AttachIcon className={orderSummaryStyle.anchorIcon({ size: 'small' })} sentiment="info" />
              {subCategory.title}
            </a>
          ) : (
            subCategory.title
          )}
        </Text>
      )}
      {subCategory.customContent ? (
        <Text as="span" prominence="strong" sentiment="neutral" variant="bodySmallStrong">
          {subCategory.customContent}
        </Text>
      ) : null}
      {subCategory.numberInput ? (
        <NumberInput
          className={orderSummaryStyle.numberInput}
          controls={subCategory.numberInputControls}
          onChange={subCategory.onChangeInput}
          size="small"
          unit={subCategory.numberInputUnit}
          value={subCategory.numberInputValue}
          {...(typeof subCategory.numberInput === 'object' ? subCategory.numberInput : null)}
        />
      ) : null}
      <SubCategoryPrice subCategory={subCategory} />
    </Stack>
    {!isNullOrUndefined(subCategory.details) ? (
      <Stack className={orderSummaryStyle.details} direction="column" gap={0.5}>
        {subCategory.details.map((detail, index) =>
          !isNullOrUndefined(detail) ? (
            <Text as="span" key={`${subCategory.title}-${index}`} sentiment="neutral" variant="bodySmall">
              {detail}
            </Text>
          ) : null,
        )}
      </Stack>
    ) : null}
  </Stack>
)
