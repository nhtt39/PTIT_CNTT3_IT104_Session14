import React, { Component } from 'react';

interface FormState {
  studentName: string;
  email: string;
  password: string;
  studentNameError: string;
  emailError: string;
  passwordError: string;
}

interface FormData {
  studentName: string;
  email: string;
  password: string;
}

export default class Ex7 extends Component<{}, FormState> {
  private nameInputRef = React.createRef<HTMLInputElement>();

  state = {
    studentName: '',
    email: '',
    password: '',
    studentNameError: '',
    emailError: '',
    passwordError: ''
  };

  componentDidMount() {
    if (this.nameInputRef.current) {
      this.nameInputRef.current.focus();
    }
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({ [name]: value } as Pick<FormState, keyof FormState>);
    if (name === 'studentName') {
      this.setState({ studentNameError: '' });
    } else if (name === 'email') {
      this.setState({ emailError: '' });
    } else if (name === 'password') {
      this.setState({ passwordError: '' });
    }
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { studentName, email, password } = this.state;

    let studentNameError = '';
    let emailError = '';
    let passwordError = '';

    if (!studentName) {
      studentNameError = 'Không được để trống';
    }
    if (!email) {
      emailError = 'Không được để trống';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      emailError = 'Email không hợp lệ';
    } else {
      const storedData = localStorage.getItem('formData');
      if (storedData) {
        const existingData: FormData[] = JSON.parse(storedData);
        if (existingData.some(data => data.email === email)) {
          emailError = 'Email đã tồn tại';
        }
      }
    }
    if (!password) {
      passwordError = 'Không được để trống';
    }

    if (studentNameError || emailError || passwordError) {
      this.setState({ studentNameError, emailError, passwordError });
      return;
    }

    const formData: FormData = { studentName, email, password };
    let storedData: FormData[] = [];
    const existingData = localStorage.getItem('formData');
    if (existingData) {
      storedData = JSON.parse(existingData);
    }
    storedData.push(formData);
    localStorage.setItem('formData', JSON.stringify(storedData));

    console.log('Form data:', formData);

    this.setState({
      studentName: '',
      email: '',
      password: '',
      studentNameError: '',
      emailError: '',
      passwordError: ''
    });
  };

  render() {
    const { studentName, email, password, studentNameError, emailError, passwordError } = this.state;
    return (
      <div>
        <h2>Đăng ký tài khoản</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Tên sinh viên</label>
            <input
              type="text"
              name="studentName"
              value={studentName}
              onChange={this.handleChange}
              ref={this.nameInputRef}
            />
            {studentNameError && <p style={{ color: 'red', margin: '5px 0 0 0' }}>{studentNameError}</p>}
          </div>
          <div>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={this.handleChange}
            />
            {emailError && <p style={{ color: 'red', margin: '5px 0 0 0' }}>{emailError}</p>}
          </div>
          <div>
            <label>Mật khẩu</label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={this.handleChange}
            />
            {passwordError && <p style={{ color: 'red', margin: '5px 0 0 0' }}>{passwordError}</p>}
          </div>
          <button type="submit">Đăng ký</button>
        </form>
      </div>
    );
  }
}
