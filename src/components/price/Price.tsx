import React from "react";
import classNames from "classnames";
import { NumberFormat, isValidNumber } from "../../helpers";

type Types = "header" | "item" | "subtotal" | "grandtotal";
type Colors = "green" | "red" | "primary";

interface PriceProps {
  type: Types;
  color?: Colors;
  label?: string;
  value?: number | string;
}

const formatValue = (value: string | number | undefined) => {
  if (!isValidNumber(value)) return;

  const num = Number(value);

  if (Object.is(num, -0)) return `( ${NumberFormat.format(0)} )`;

  return num < 0
    ? `( ${NumberFormat.format(-num)} )`
    : NumberFormat.format(num);
};

export const Price: React.FC<PriceProps> = props => {
  if (props.label === undefined && props.value === undefined)
    throw new Error("Price must have either a label or a value.");

  return (
    <div
      className={classNames("tui-price", `tui-price--${props.type}`, {
        "tui-price--no-value":
          props.value === undefined || !isValidNumber(props.value),
      })}
    >
      <span
        className={classNames("tui-price__label", {
          [`tui-price--${props.color}`]: props.color !== undefined,
        })}
      >
        {props.label}
      </span>
      <span
        className={classNames("tui-price__value", {
          "tui-price--grey": Number(props.value) === 0,
          [`tui-price--${props.color}`]: props.color !== undefined && props.type === "grandtotal",
        })}
      >
        {formatValue(props.value)}
      </span>
    </div>
  );
};
