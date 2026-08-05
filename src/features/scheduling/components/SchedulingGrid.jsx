import { memo, useCallback } from 'react'
import { Grid } from 'react-window'
import { GridCell } from './GridCell'
import { GridHeader } from './GridHeader'
import styles from './SchedulingGrid.module.css'

const COLUMN_WIDTH = 150
const ROW_HEIGHT = 48
const TIME_COLUMN_WIDTH = 80

const CellRenderer = ({
  columnIndex,
  rowIndex,
  style,
  vets,
  timeSlots,
  gridData,
  onCellClick,
}) => {
  if (columnIndex === 0) {
    const slot = timeSlots[rowIndex]
    return (
      <div style={style} className={styles.timeCell}>
        <span className={styles.timeLabel}>{slot?.label}</span>
      </div>
    )
  }

  const vetIndex = columnIndex - 1
  const cellData = gridData[vetIndex]?.[rowIndex]
  const vet = vets[vetIndex]

  return (
    <div style={style}>
      <GridCell
        status={cellData?.status}
        slot={cellData?.slot}
        appointment={cellData?.appointment}
        onClick={onCellClick}
        vetId={vet?.id}
      />
    </div>
  )
}

export const SchedulingGrid = memo(
  ({ vets, timeSlots, gridData, onCellClick }) => {
    const cellProps = {
      vets,
      timeSlots,
      gridData,
      onCellClick,
    }

    const columnCount = vets.length + 1
    const rowCount = timeSlots.length

    const columnWidth = useCallback((index) => {
      return index === 0 ? TIME_COLUMN_WIDTH : COLUMN_WIDTH
    }, [])

    return (
      <div className={styles.container}>
        <GridHeader vets={vets} />
        <div className={styles.gridWrapper}>
          <Grid
            cellComponent={CellRenderer}
            cellProps={cellProps}
            columnCount={columnCount}
            columnWidth={columnWidth}
            rowCount={rowCount}
            rowHeight={ROW_HEIGHT}
            className={styles.grid}
            overscanCount={5}
          />
        </div>
      </div>
    )
  },
)

SchedulingGrid.displayName = 'SchedulingGrid'

export default SchedulingGrid
