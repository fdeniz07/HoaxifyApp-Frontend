import PropTypes from "prop-types";
import { Spinner } from "./Spinner";

export function Button({ apiProgress, disabled, children }) {
  return (
    <button
      className="btn btn-primary w-100"
      disabled={apiProgress || disabled}
    >
      {apiProgress && <Spinner sm={true} />}
      {children}
    </button>
  );
}

Button.propTypes = {
  apiProgress: PropTypes.bool,
  disabled: PropTypes.bool,
  children: PropTypes.node,
};

Button.defaultProps = {
  apiProgress: false,
  disabled: false,
};
