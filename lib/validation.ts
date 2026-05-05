export const validators = {
  email: (value: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
  fullName: (value: string): boolean => value.trim().length >= 2,
  education: (value: string): boolean => value !== '',
  profession: (value: string): boolean => value.trim().length >= 2,
  purpose: (value: string): boolean => value.trim().length >= 10,
  screenshot: (file: File | null): boolean => file !== null,
};

export const toBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(',')[1]);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export const GOOGLE_SCRIPT_URL =
  process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL ||
  'https://script.google.com/macros/s/AKfycbyHAi1LAoWSfEI8-zsz7yC5ZCGs33hTS9sGoeyZjVHweSoHIHblvg6r2JKznk-chJwYlQ/exec';
