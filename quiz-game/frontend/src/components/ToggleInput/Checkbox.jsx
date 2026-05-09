import styles from './ToggleInput.module.css'

function Checkbox({ defaultChecked, onChange}) {
  
  return (
    <label className={styles.switch}>
        <input 
          type="checkbox" defaultChecked={ defaultChecked } onChange={onChange}/>
        <span></span>
    </label>
  )
}

export default Checkbox
