import styles from './ToggleInput.module.css'

function Radio({ register = null, name, value }) {
  return (
    <div>
      <label className={styles.switch}>
        <input
          type="radio"
          value={value}
          {...(register ? register(name) : {})}
        />
        <span />
      </label>
    </div>
  );
}

export default Radio;