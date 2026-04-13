import React, { useEffect, useRef, forwardRef } from 'react';
import { createRoot } from 'react-dom/client';

const Input = ({ forwardedRef, ...otherProps }) => {
    return <input {...otherProps} ref={forwardedRef} />;
};

// forwardRef so we can pass ref down to actual input
const TextInput = forwardRef((props, ref) => {
    return <Input {...props} forwardedRef={ref} />;
});

const FocusableInput = (props) => {
    // need ref to directly access the input element
    const ref = useRef(null);

    // handles both cases - if focused is true on mount
    // and when it flips from false to true
    useEffect(() => {
        if (props.focused) {
            // ?. just incase ref isnt attached yet
            ref.current?.focus();
        }
    }, [props.focused]); // only care when focused changes, nothing else

    return <TextInput ref={ref} />;
};

const App = (props) => <FocusableInput focused={props.focused} />;

document.body.innerHTML = "<div id='root'></div>";
const root = createRoot(document.getElementById("root"));
root.render(<App />);