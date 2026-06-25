'use client'

import { showToast } from "@/components/toast/Toast";
import { api } from "@/lib/axios";
import { IUser } from "@/proxy";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Cookies from "js-cookie"


export default function Login() {

  const[username, setUsername] = useState('')
  const[password, setPassword] = useState('')
  const router = useRouter()

  const onLogin = async (e: React.SubmitEvent) => {
    e.preventDefault()

    try {
      const res = await api.post('user/login', {
        username,
        password
      }, {
        withCredentials: true
      })

      showToast(res.data.message, 'success')
      const data = res.data.data as IUser

      Cookies.set("user", JSON.stringify(data), {
        expires: 1
      })

      localStorage.setItem("token", res.data.token)

      router.push(`/${data.role.toLowerCase()}`)
    } catch (error: any) {
      showToast(error?.response?.data?.error || error.message || "Unknown Error",'danger')
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: "#fff8f0" }}>
      <div className="card border-0 shadow" style={{ width: "100%", maxWidth: "400px", borderRadius: "12px" }}>
        <div className="card-body p-4 p-md-5">
          <div className="d-flex align-items-center justify-content-center flex-column">
            <h5 className="fw-bold mb-1">Selamat datang</h5>
            <p className="text-muted small mb-4">Login ROTI-LIK</p>
          </div>

          <form onSubmit={onLogin}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Username</label>
              <input
                type="text"
                name="username"
                className="form-control form-control-sm py-2"
                placeholder="Masukkan Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="form-label small fw-semibold">Password</label>
              <input
                type="password"
                name="password"
                className="form-control form-control-sm py-2"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn w-100 py-2 text-white fw-semibold" style={{ background: "#dea02c", borderRadius: "8px" }}>
              Masuk
            </button>
          </form>

          <p className="text-center text-muted small mt-4 mb-0">
            Belum punya akun?
          </p>
            
          <Link href={'/register'}>
          <button type="button" className="btn w-100 py-2 btn-link">Daftar</button>
          </Link>
        </div>
      </div>
    </div>
  );
}