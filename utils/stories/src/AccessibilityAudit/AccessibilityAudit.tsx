import LinkTo from '@storybook/addon-links/react'
import { CheckCircleIcon } from '@ultraviolet/icons/CheckCircleIcon'
import { CloseCircleOutlineIcon } from '@ultraviolet/icons/CloseCircleOutlineIcon'
import { HelpCircleOutlineIcon } from '@ultraviolet/icons/HelpCircleOutlineIcon'
import { Link, ProgressBar, Stack, Table, Text, Tooltip } from '@ultraviolet/ui'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { findComponentState } from '../ComponentState/constants'
import { storiesComponentModules, storiesCompositionsModules } from '../constants'
import type { ComponentStoryModule } from '../constants'
import { A11Y_LEVELS, WCAG_PRINCIPLES } from './constants'
import { findA11yLevel, getComponentA11yStatus, getComponentAuditCategories } from './helpers'
import type { A11yLevel, AuditCategories, ComponentA11yStatus, WcagPrinciple } from './types'

type ComponentInfo = {
  title: string
  name: string
  state: {
    label: string
    icon: ReactNode
    description: ReactNode
  }
  a11yLevel: A11yLevel
  a11yStatus: ComponentA11yStatus
  auditCategories: AuditCategories
}

const AccessibilityAudit = () => {
  const [modules, setModules] = useState<PromiseSettledResult<ComponentStoryModule>[] | null>(null)

  useEffect(() => {
    Promise.allSettled([...storiesComponentModules, ...storiesCompositionsModules])
      .then(localModules => {
        setModules(localModules)
      })
      .catch((error: unknown) => {
        const { error: consoleError } = console

        if (error instanceof Error) {
          consoleError('Error loading component stories:', error)
        }
      })
  }, [])

  const componentsInfo: ComponentInfo[] =
    modules
      ?.filter((module): module is PromiseFulfilledResult<ComponentStoryModule> => module.status === 'fulfilled')
      .map(module => {
        const parameters = module.value.default.parameters
        const destructuredName: string[] = module.value.default.title.split('/') ?? []

        const componentName = destructuredName.at(-1) ?? 'Unknown'

        return {
          title: module.value.default.title,
          name: componentName,
          state: findComponentState(parameters),
          a11yLevel: findA11yLevel(parameters),
          a11yStatus: getComponentA11yStatus(parameters),
          auditCategories: getComponentAuditCategories(parameters),
        } satisfies ComponentInfo
      }) ?? []

  const getPrincipleCompletion = (principle: WcagPrinciple) => {
    const total = componentsInfo.length
    const completed = componentsInfo.filter(c => c.a11yStatus[principle]).length
    return total > 0 ? Math.round((completed / total) * 100) : 0
  }

  const getComponentsForCategory = (categoryId: WcagPrinciple) => componentsInfo.filter(c => c.a11yStatus[categoryId])

  const groupedComponents = componentsInfo.reduce<{ name: string; components: ComponentInfo[] }[]>((acc, component) => {
    const [packageName, ...path] = component.title.split('/')
    const category = packageName === 'Compositions' ? 'Compositions' : path.slice(0, -1).join('/')
    const group = acc.find(g => g.name === category)

    if (group) {
      group.components.push(component)
    } else {
      acc.push({ name: category, components: [component] })
    }

    return acc
  }, [])

  const auditedComponents = componentsInfo.filter(component => component.a11yLevel !== 'unknown')
  const auditedPercentage =
    componentsInfo.length > 0 ? Math.round((auditedComponents.length / componentsInfo.length) * 100) : 0
  const compliantComponents = componentsInfo.filter(component => component.a11yLevel === 'compliant')
  const compliantPercentage =
    componentsInfo.length > 0 ? Math.round((compliantComponents.length / componentsInfo.length) * 100) : 0

  return (
    <Stack gap={5}>
      <Stack gap={2}>
        <Text as="p" variant="body">
          Accessibility audit tracking for all Ultraviolet components.
        </Text>
      </Stack>

      <Stack gap={2}>
        <ProgressBar
          label="Audited components"
          showProgress
          suffix={`% (${auditedComponents.length}/${componentsInfo.length})`}
          max={100}
          value={auditedPercentage}
          sentiment={auditedPercentage === 100 ? 'success' : 'primary'}
          direction="column"
        />
        <ProgressBar
          label="Compliant components"
          showProgress
          suffix={`% (${compliantComponents.length}/${componentsInfo.length})`}
          max={100}
          value={compliantPercentage}
          sentiment="success"
          direction="column"
        />
      </Stack>

      <Stack gap={3}>
        <Text as="h2" variant="heading">
          Accessibility Levels
        </Text>
        <Stack gap={2} direction="row">
          {Object.entries(A11Y_LEVELS)
            .filter(([key]) => key !== 'unknown')
            .map(([key, { icon, label, description }]) => (
              <Stack key={key} gap={1} justifyContent="left">
                <Stack direction="row" gap={1} alignItems="center">
                  {icon}
                  <Text as="h3" variant="headingSmall" style={{ margin: 0 }}>
                    {label}
                  </Text>
                </Stack>
                {description}
              </Stack>
            ))}
        </Stack>
      </Stack>

      <Stack gap={2}>
        <Text as="h2" variant="heading">
          WCAG Principles
        </Text>
        <Text as="p" variant="body">
          Based on the <Link href="https://www.w3.org/WAI/WCAG22/Understanding/">WCAG 2.2 documentation</Link>.
        </Text>
        <Text as="p" variant="body">
          A component validates a principle if it has been audited and we found no violation of all rules within this
          principle.
        </Text>
        <Table
          columns={[
            { label: 'Principle' },
            { label: 'Progress', minWidth: '50%', width: '300px' },
            { label: 'Components' },
          ]}
          stripped
        >
          <Table.Body>
            {WCAG_PRINCIPLES.map(principle => {
              const percentage = getPrincipleCompletion(principle.name)
              const completedCount = getComponentsForCategory(principle.name).length

              return (
                <Table.Row id={principle.name} key={principle.name}>
                  <Table.Cell>
                    <Text as="span" variant="body">
                      {principle.label}
                    </Text>
                  </Table.Cell>
                  <Table.Cell align="left">
                    <ProgressBar
                      max={100}
                      sentiment={percentage === 100 ? 'success' : 'primary'}
                      value={percentage}
                      direction="row"
                      label={`${percentage}%`}
                    />
                  </Table.Cell>
                  <Table.Cell>
                    <Text as="span" variant="body">
                      {completedCount}/{componentsInfo.length}
                    </Text>
                  </Table.Cell>
                </Table.Row>
              )
            })}
          </Table.Body>
        </Table>
      </Stack>

      <Stack gap={2}>
        <Text as="h2" variant="heading">
          Methodology
        </Text>
        <Text as="h3" variant="headingSmall" style={{ margin: 0 }}>
          Technologies used for the Design System components
        </Text>
        <Text as="ul" variant="body" style={{ margin: 0 }}>
          <li>HTML5</li>
          <li>CSS</li>
          <li>JavaScript</li>
        </Text>
        <Text as="h3" variant="headingSmall" style={{ margin: 0 }}>
          User agents and assistive technologies used to verify content accessibility
        </Text>
        <Text as="p" variant="body">
          Components are tested using the following tools:
        </Text>
        <Text as="ul" variant="body" style={{ margin: 0 }}>
          <li>on MacOS computer with Chrome, Firefox, Safari and VoiceOver;</li>
        </Text>
        <Text as="h3" variant="headingSmall" style={{ margin: 0 }}>
          Audits and corrections
        </Text>
        <Text as="p" variant="body">
          We use AI assistance to find accessibility issues and relevant rules using the WCAG documentation as the
          source of truth. Accessibility audits and subsequent corrections are initiated with AI, then verified and
          finalized by the maintainers.
        </Text>
      </Stack>

      <Stack gap={5}>
        <Text as="h2" variant="heading">
          All Components
        </Text>
        <Text as="p" variant="body">
          Total: {componentsInfo.length} components
        </Text>
        {groupedComponents.map(group => (
          <Stack key={group.name} gap={0.5}>
            <Text as="h3" variant="headingSmall" style={{ margin: 0 }}>
              {group.name}
            </Text>
            <Table
              columns={[
                { label: 'Name', width: '40%' },
                { label: 'Accessibility Level', width: '40%' },
                { label: 'Accessibility Status', width: '20%' },
              ]}
              style={{ tableLayout: 'fixed' }}
              stripped
            >
              <Table.Body>
                {group.components.map(component => (
                  <Table.Row id={component.title} key={component.title}>
                    <Table.Cell>
                      <Link
                        size="small"
                        render={
                          <LinkTo
                            title={component.a11yLevel !== 'unknown' ? `${component.title}/A11y` : component.title}
                            name="Docs"
                          />
                        }
                      >
                        {component.name}
                      </Link>
                    </Table.Cell>
                    <Table.Cell>
                      {component.a11yLevel === 'unknown' ? (
                        <Stack direction="row" gap={0.5} alignItems="center">
                          <HelpCircleOutlineIcon size="medium" sentiment="neutral" />
                          <Text as="span" variant="body">
                            Not audited
                          </Text>
                        </Stack>
                      ) : (
                        <Stack direction="row" gap={0.5} alignItems="center">
                          {A11Y_LEVELS[component.a11yLevel].icon}
                          <Text as="span" variant="body">
                            {A11Y_LEVELS[component.a11yLevel].label}
                          </Text>
                        </Stack>
                      )}
                    </Table.Cell>
                    <Table.Cell>
                      <Stack direction="row" gap={1}>
                        {component.a11yLevel !== 'unknown' ? (
                          component.auditCategories.map(category => (
                            <Text as="span" key={category.id} variant="bodySmall">
                              <Tooltip text={category.label}>
                                {category.completed ? (
                                  <CheckCircleIcon size="medium" sentiment="success" />
                                ) : (
                                  <CloseCircleOutlineIcon size="medium" sentiment="danger" />
                                )}
                              </Tooltip>
                            </Text>
                          ))
                        ) : (
                          <Text as="span" variant="body">
                            -
                          </Text>
                        )}
                      </Stack>
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          </Stack>
        ))}
      </Stack>
    </Stack>
  )
}

export default AccessibilityAudit
