const CustomPropTypes = {
  SelectedItemRenderer: (props, propName, componentName) => {
    if (props.showSelectBox && props.selectedItemRenderer === undefined) {
      return new Error(
        `Invalid prop ${propName} supplied to ${componentName}. ${propName} is required when showSelectBox is true.`
      );
    }

    return null;
  },
};

export default CustomPropTypes;
