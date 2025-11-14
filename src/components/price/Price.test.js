import React from "react";
import { render } from "@testing-library/react";
import { Price } from "./Price";

describe("Price", () => {
  test("renders without crashing", () => {
    render(<Price type="header" label="Lorem" value={1} />);
  });

  test("renders types, values, and colours", () => {
    render(
      <>
        <Price type="header" label="Lorem" />
        <Price type="header" value={-1} />
        <Price type="header" value={0} />
        <Price type="header" value={1} />

        <Price type="header" label="Lorem" value={0} color="green" />
        <Price type="header" label="Lorem" value={-0} color="red" />

        <Price type="item" label="Lorem" value={1} color="green" />
        <Price type="item" label="Lorem" value={-1} color="red" />

        <Price type="subtotal" label="Lorem" value={1.23456789} color="green" />
        <Price type="subtotal" label="Lorem" value={-1.23456789} color="red" />

        <Price
          type="grandtotal"
          label="Lorem"
          value={987654321.0}
          color="green"
        />
        <Price
          type="grandtotal"
          label="Lorem"
          value={-987654321.0}
          color="red"
        />
      </>
    );
  });

  test("formats positive value", () => {
    const { getByText } = render(
      <Price type="item" label="Lorem" value={200.2} />
    );
    getByText("$200.20");
  });

  test("formats negative value", () => {
    const { getByText } = render(
      <Price type="item" label="Lorem" value={-1} />
    );
    getByText("( $1.00 )");
  });

  test("formats +0 value without brackets", () => {
    const { getByText } = render(<Price type="item" label="Lorem" value={0} />);
    getByText("$0.00");
  });

  test("formats -0 with brackets", () => {
    const { getByText } = render(
      <Price type="item" label="Lorem" value={-0} />
    );
    getByText("( $0.00 )");
  });
});
