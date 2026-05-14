import { Form } from 'react-bootstrap'

const FormInput = (props) => {
  return (
    <>
      <Form.Group className="form-group">
        <Form.Label>{props.label} {props.mandatory ? <span className="text-danger">{props.mandatory}</span> : ''}</Form.Label>
        <div className='w-100 position-relative'>
          <div className="input-group">
            <Form.Control {...props} />
            {props.passwordeyes}
          </div>
          {props.error}
        </div>
        {props.note}
      </Form.Group>
    </>
  )
}

export default FormInput
