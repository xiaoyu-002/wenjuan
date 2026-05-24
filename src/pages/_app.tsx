import type { AppProps } from "next/app";
// Next.js 内置了性能指标的类型定义
import { NextWebVitalsMetric } from "next/app";

// 🌟 核心：导出 reportWebVitals 函数
export function reportWebVitals(metric: NextWebVitalsMetric) {
  // metric 对象包含 id, name, startTime, value, label 等字段
  // 我们只关心核心的 Web Vitals 指标 (FCP, LCP, CLS, FID, TTFB)
  if (metric.label === "web-vital") {
    // 打印指标名称和对应的值 (毫秒)
    console.log(`[Performance] ${metric.name}: ${Math.round(metric.value)}ms`);
  }
}

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
