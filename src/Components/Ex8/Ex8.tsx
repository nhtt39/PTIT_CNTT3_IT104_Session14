import React, { Component } from 'react';

interface FormState {
  email: string;
  password: string;
  emailError: string;
  passwordError: string;
}

interface FormData {
  email: string;
  password: string;
}

export default class Ex8 extends Component<{}, FormState> {
  state = {
    email: '',
    password: '',
    emailError: '',
    passwordError: ''
  };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({ [name]: value } as Pick<FormState, keyof FormState>);
    if (name === 'email') {
      this.setState({ emailError: '' });
    } else if (name === 'password') {
      this.setState({ passwordError: '' });
    }
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { email, password } = this.state;

    let emailError = '';
    let passwordError = '';

    if (!email) {
      emailError = 'Không được để trống';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      emailError = 'Email không hợp lệ';
    } else {
      const storedData = localStorage.getItem('formData');
      if (storedData) {
        const existingData: FormData[] = JSON.parse(storedData);
        const user = existingData.find(data => data.email === email);
        if (!user) {
          emailError = 'Email không tồn tại';
        } else if (user.password !== password) {
          passwordError = 'Mật khẩu không đúng';
        }
      } else {
        emailError = 'Email không tồn tại';
      }
    }
    if (!password) {
      passwordError = 'Không được để trống';
    }

    if (emailError || passwordError) {
      this.setState({ emailError, passwordError });
      return;
    }

    console.log('Login successful:', { email, password });

    this.setState({
      email: '',
      password: '',
      emailError: '',
      passwordError: ''
    });
  };

  render() {
    const { email, password, emailError, passwordError } = this.state;
    return (
      <div>
        <h2>Đăng nhập tài khoản</h2>
        <form onSubmit={this.handleSubmit}>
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
          <button type="submit">Đăng nhập</button>
        </form>
      </div>
    );
  }
}
