import { Exercise, QuestionType } from "../types";

/**
 * Generates exactly 32 exercises for any given lesson ID:
 * - 24 Multiple Choice questions (type: "multiple_choice", index 1 to 24)
 * - 4 True/False questions (type: "true_false", index 25 to 28)
 * - 4 Fill-in-the-blank questions (type: "fill_blank", index 29 to 32)
 */
export function generateExercisesForLesson(lessonId: string, lessonTitle: string): Exercise[] {
  const exercises: Exercise[] = [];

  // Helpers to format IDs and structures
  const makeId = (prefix: string, index: number) => `${lessonId}-${prefix}-${index}`;

  // ==========================================
  // PHASE 1: 24 MULTIPLE CHOICE QUESTIONS (1-24)
  // ==========================================
  for (let i = 1; i <= 24; i++) {
    let question = "";
    let options: string[] = [];
    let answer = "";
    let hint = "";
    let solution = "";

    // Generate topic-specific math questions
    switch (lessonId) {
      case "bai-1": { // Giá trị lượng giác của góc lượng giác
        if (i <= 6) {
          // Degree to Radian conversion
          const degs = [30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360];
          const deg = degs[(i - 1) % degs.length];
          const num = deg / 15;
          const den = 12;
          const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
          const g = gcd(deg, 180);
          const n = deg / g;
          const d = 180 / g;
          const radStr = d === 1 ? `${n}\\pi` : n === 1 ? `\\pi/${d}` : `${n}\\pi/${d}`;
          
          question = `Đổi góc có số đo $${deg}^\\circ$ sang đơn vị radian.`;
          options = [
            `A. $${radStr}$`,
            `B. $${n === 1 ? "2" : (n+1)}\\pi/${d}$`,
            `C. $${n}\\pi/${d+2}$`,
            `D. $${n-1 === 0 ? "" : n-1}\\pi/${d}$`
          ];
          // Simple shuffling placeholder: answer is A
          answer = options[0];
          hint = "Áp dụng công thức đổi số đo từ độ sang radian: $\\alpha = a \\cdot \\frac{\\pi}{180}$";
          solution = `Ta thực hiện phép đổi số đo từ độ sang radian:\n$${deg}^\\circ = ${deg} \\cdot \\frac{\\pi}{180} \\text{ rad} = ${radStr} \\text{ rad}$.\nDo đó phương án đúng là A.`;
        } else if (i <= 12) {
          // Radian to Degree conversion
          const radsNum = [1, 1, 2, 3, 5, 5, 7, 11];
          const radsDen = [6, 4, 3, 4, 6, 4, 6, 6];
          const idx = (i - 7) % radsNum.length;
          const num = radsNum[idx];
          const den = radsDen[idx];
          const degValue = (num * 180) / den;

          question = `Đổi góc có số đo $\\frac{${num === 1 ? "" : num}\\pi}{${den}}$ radian sang đơn vị độ.`;
          options = [
            `A. $${degValue - 10}^\\circ$`,
            `B. $${degValue}^\\circ$`,
            `C. $${degValue + 15}^\\circ$`,
            `D. $${degValue * 2}^\\circ$`
          ];
          answer = options[1]; // B
          hint = "Áp dụng công thức đổi từ radian sang độ: $a = \\alpha \\cdot \\frac{180^\\circ}{\\pi}$";
          solution = `Thực hiện đổi số đo:\n$\\frac{${num === 1 ? "" : num}\\pi}{${den}} \\text{ rad} = \\frac{${num === 1 ? "" : num}\\pi}{${den}} \\cdot \\left(\\frac{180}{\\pi}\\right)^\\circ = ${degValue}^\\circ$.\nPhương án chính xác là B.`;
        } else if (i <= 16) {
          // Length of arc: l = R * alpha
          const R = 5 * (i - 11);
          const alpha = i % 2 === 0 ? "2" : "\\pi/4";
          const lenStr = i % 2 === 0 ? `${R * 2}` : `${R}/4 \\pi`;

          question = `Cho một đường tròn có bán kính $R = ${R}$ cm. Tính độ dài $l$ của cung tròn có số đo bằng $${alpha}$ radian.`;
          options = [
            `A. $${lenStr}$ cm`,
            `B. $${R + 2}$ cm`,
            `C. $${R * 3}$ cm`,
            `D. $1$ cm`
          ];
          answer = options[0]; // A
          hint = "Sử dụng công thức tính độ dài cung tròn: $l = R \\cdot \\alpha$ với $\\alpha$ là radian.";
          solution = `Theo công thức độ dài cung tròn $l = R \\cdot \\alpha$, với $R = ${R}$ và $\\alpha = ${alpha}$:\n$l = ${R} \\cdot ${alpha} = ${lenStr}$ cm.\nVậy đáp án đúng là A.`;
        } else {
          // Trigonometric values / Quadrants
          const signs = [
            { quad: "I (0 < x < \\pi/2)", sin: "+", cos: "+", tan: "+", cot: "+" },
            { quad: "II (\\pi/2 < x < \\pi)", sin: "+", cos: "-", tan: "-", cot: "-" },
            { quad: "III (\\pi < x < 3\\pi/2)", sin: "-", cos: "-", tan: "+", cot: "+" },
            { quad: "IV (3\\pi/2 < x < 2\\pi)", sin: "-", cos: "+", tan: "-", cot: "-" }
          ];
          const s = signs[(i - 17) % 4];
          question = `Cho góc lượng giác $x$ thuộc góc phần tư thứ $${s.quad}$. Khẳng định nào sau đây là ĐÚNG về dấu của các giá trị lượng giác?`;
          options = [
            `A. $\\sin x > 0$ và $\\cos x > 0$`,
            `B. $\\sin x$ mang dấu "${s.sin}" và $\\cos x$ mang dấu "${s.cos}"`,
            `C. $\\tan x$ luôn luôn âm`,
            `D. $\\cot x$ luôn luôn dương`
          ];
          answer = options[1]; // B
          hint = "Nhớ quy tắc xét dấu trên đường tròn lượng giác: Trục hoành là trục cos, trục tung là trục sin.";
          solution = `Ở góc phần tư thứ $${s.quad}$:\n- Trục hoành (cosin) mang dấu ${s.cos}.\n- Trục tung (sin) mang dấu ${s.sin}.\nDo đó khẳng định B là chính xác.`;
        }
        break;
      }

      case "bai-2": { // Công thức lượng giác
        const angles = [15, 30, 45, 60, 75, 90];
        const val = angles[i % angles.length];
        if (i <= 8) {
          question = `Tính giá trị của biểu thức rút gọn $P = \\sin(x + \\frac{\\pi}{${i % 4 === 0 ? 3 : 4}}) \\cos(x) - \\cos(x + \\frac{\\pi}{${i % 4 === 0 ? 3 : 4}}) \\sin(x)$.`;
          const ansVal = i % 4 === 0 ? "\\sin(\\pi/3) = \\sqrt{3}/2" : "\\sin(\\pi/4) = \\sqrt{2}/2";
          options = [
            `A. $1$`,
            `B. $0$`,
            `C. $${i % 4 === 0 ? "\\sqrt{3}/2" : "\\sqrt{2}/2"}$`,
            `D. $-1$`
          ];
          answer = options[2]; // C
          hint = "Sử dụng công thức cộng lượng giác cho hiệu của sin: $\\sin(a - b) = \\sin a \\cos b - \\cos a \\sin b$.";
          solution = `Đặt $a = x + \\frac{\\pi}{${i % 4 === 0 ? 3 : 4}}$ và $b = x$.\nÁp dụng công thức cộng $\\sin(a-b)$:\n$P = \\sin\\left( (x + \\frac{\\pi}{${i % 4 === 0 ? 3 : 4}}) - x \\right) = \\sin\\left(\\frac{\\pi}{${i % 4 === 0 ? 3 : 4}}\\right) = ${i % 4 === 0 ? "\\frac{\\sqrt{3}}{2}" : "\\frac{\\sqrt{2}}{2}"}$.\nPhương án C là đúng.`;
        } else if (i <= 16) {
          question = `Rút gọn biểu thức nhân đôi: $A = 2 \\sin(${i}x) \\cos(${i}x)$.`;
          options = [
            `A. $\\sin(${2*i}x)$`,
            `B. $\\cos(${2*i}x)$`,
            `C. $2 \\sin(${2*i}x)$`,
            `D. $\\sin^2(${i}x)$`
          ];
          answer = options[0]; // A
          hint = "Áp dụng công thức nhân đôi cơ bản: $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$.";
          solution = `Áp dụng công thức nhân đôi với $\\alpha = ${i}x$:\n$2 \\sin(${i}x) \\cos(${i}x) = \\sin(2 \\cdot ${i}x) = \\sin(${2*i}x)$.\nDo đó phương án đúng là A.`;
        } else {
          question = `Biến đổi tích thành tổng biểu thức sau: $M = \\cos(${i}x) \\cos(x)$.`;
          options = [
            `A. $\\frac{1}{2} [\\cos(${i+1}x) + \\cos(${i-1}x)]$`,
            `B. $\\frac{1}{2} [\\sin(${i+1}x) + \\sin(${i-1}x)]$`,
            `C. $\\cos(${i+1}x) + \\cos(${i-1}x)$`,
            `D. $-\\frac{1}{2} [\\cos(${i+1}x) - \\cos(${i-1}x)]$`
          ];
          answer = options[0]; // A
          hint = "Công thức tích thành tổng: $\\cos a \\cos b = \\frac{1}{2}[\\cos(a+b) + \\cos(a-b)]$.";
          solution = `Áp dụng công thức tích thành tổng cho cosin:\n$\\cos(${i}x) \\cos(x) = \\frac{1}{2}[\\cos(${i}x + x) + \\cos(${i}x - x)] = \\frac{1}{2}[\\cos(${i+1}x) + \\cos(${i-1}x)]$.\nPhương án chính xác là A.`;
        }
        break;
      }

      case "bai-3": { // Hàm số lượng giác
        if (i <= 8) {
          question = `Tìm tập xác định $D$ của hàm số $y = \\tan(${i}x)$.`;
          options = [
            `A. $D = \\mathbb{R} \\setminus \\{\\frac{\\pi}{${2*i}} + k \\frac{\\pi}{${i}}, k \\in \\mathbb{Z}\\}$`,
            `B. $D = \\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$`,
            `C. $D = \\mathbb{R}$`,
            `D. $D = \\mathbb{R} \\setminus \\{\\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\}$`
          ];
          answer = options[0]; // A
          hint = "Hàm số $y = \\tan u$ xác định khi $u \\ne \\frac{\\pi}{2} + k\\pi$.";
          solution = `Điều kiện xác định của hàm số $y = \\tan(${i}x)$ là:\n$${i}x \\ne \\frac{\\pi}{2} + k\\pi \\Longleftrightarrow x \\ne \\frac{\\pi}{${2*i}} + k \\frac{\\pi}{${i}}$ ($k \\in \\mathbb{Z}$).\nVậy phương án đúng là A.`;
        } else if (i <= 16) {
          const shift = i - 8;
          question = `Tìm giá trị lớn nhất (M) và giá trị nhỏ nhất (m) của hàm số $y = ${shift} \\sin x + ${shift + 1}$.`;
          const maxVal = shift + shift + 1;
          const minVal = -shift + shift + 1;
          options = [
            `A. $M = ${maxVal}, m = ${minVal}$`,
            `B. $M = ${shift}, m = -${shift}$`,
            `C. $M = ${shift + 1}, m = 0$`,
            `D. $M = ${maxVal + 2}, m = ${minVal - 2}$`
          ];
          answer = options[0]; // A
          hint = "Vì $-1 \\le \\sin x \\le 1$ với mọi $x \\in \\mathbb{R}$, hãy nhân thêm hệ số và cộng hằng số vào các vế.";
          solution = `Ta có: $-1 \\le \\sin x \\le 1 \\quad \\forall x \\in \\mathbb{R}$.\nNhân cả hai vế với số dương ${shift}:\n$-${shift} \\le ${shift} \\sin x \\le ${shift}$.\nCộng thêm ${shift + 1} vào các vế:\n$-${shift} + ${shift + 1} \\le ${shift} \\sin x + ${shift + 1} \\le ${shift} + ${shift + 1} \\Longleftrightarrow ${minVal} \\le y \\le ${maxVal}$.\nDo đó giá trị lớn nhất $M = ${maxVal}$, nhỏ nhất $m = ${minVal}$. Phương án đúng là A.`;
        } else {
          const k = i - 15;
          question = `Tìm chu kỳ tuần hoàn $T$ của hàm số $y = \\cos(${k}x)$.`;
          const T_val = k === 1 ? "2\\pi" : `2\\pi/${k}`;
          options = [
            `A. $T = ${T_val}$`,
            `B. $T = \\pi$`,
            `C. $T = \\frac{\\pi}{${k}}$`,
            `D. $T = 2\\pi$`
          ];
          answer = options[0]; // A
          hint = "Hàm số $y = \\cos(ax + b)$ có chu kỳ tuần hoàn là $T = \\frac{2\\pi}{|a|}$.";
          solution = `Áp dụng công thức tính chu kỳ cho hàm số $y = \\cos(${k}x)$ với $a = ${k}$:\n$T = \\frac{2\\pi}{|${k}|} = ${T_val}$.\nPhương án chính xác là A.`;
        }
        break;
      }

      case "bai-4": { // Phương trình lượng giác cơ bản
        if (i <= 8) {
          const val = i % 2 === 0 ? "1" : "0";
          const solStr = i % 2 === 0 ? "\\pi/2 + k2\\pi" : "k\\pi";
          question = `Tìm nghiệm của phương trình lượng giác đặc biệt: $\\sin x = ${val}$.`;
          options = [
            `A. $x = ${solStr}, k \\in \\mathbb{Z}$`,
            `B. $x = \\pi + k2\\pi, k \\in \\mathbb{Z}$`,
            `C. $x = k2\\pi, k \\in \\mathbb{Z}$`,
            `D. $x = \\pi/2 + k\\pi, k \\in \\mathbb{Z}$`
          ];
          answer = options[0]; // A
          hint = "Đây là các điểm cực trị đặc biệt trên đường tròn lượng giác.";
          solution = `- Nếu $\\sin x = 0$, điểm biểu diễn là hai điểm mút trục hoành, tức là $x = k\\pi$.\n- Nếu $\\sin x = 1$, điểm biểu diễn là điểm cao nhất trên trục tung, tức là $x = \\frac{\\pi}{2} + k2\\pi$.\nPhương án chính xác là A.`;
        } else if (i <= 16) {
          const k = i - 8;
          question = `Giải phương trình lượng giác cơ bản: $\\cos x = \\cos(\\frac{\\pi}{${k + 1}})$.`;
          options = [
            `A. $x = \\pm \\frac{\\pi}{${k + 1}} + k2\\pi, k \\in \\mathbb{Z}$`,
            `B. $x = \\frac{\\pi}{${k + 1}} + k\\pi, k \\in \\mathbb{Z}$`,
            `C. $x = \\pm \\frac{\\pi}{${k + 1}} + k\\pi, k \\in \\mathbb{Z}$`,
            `D. Vô nghiệm`
          ];
          answer = options[0]; // A
          hint = "Phương trình $\\cos x = \\cos \\alpha$ có nghiệm tổng quát là $x = \\pm \\alpha + k2\\pi$.";
          solution = `Áp dụng công thức nghiệm của phương trình cosin:\n$\\cos x = \\cos\\left(\\frac{\\pi}{${k + 1}}\\right) \\Longleftrightarrow x = \\pm \\frac{\\pi}{${k + 1}} + k2\\pi$ ($k \\in \\mathbb{Z}$).\nVậy phương án A là đáp án đúng.`;
        } else {
          const k = i - 16;
          question = `Tìm nghiệm của phương trình lượng giác: $\\tan x = \\sqrt{3}$.`;
          options = [
            `A. $x = \\frac{\\pi}{3} + k\\pi, k \\in \\mathbb{Z}$`,
            `B. $x = \\frac{\\pi}{3} + k2\\pi, k \\in \\mathbb{Z}$`,
            `C. $x = \\frac{\\pi}{6} + k\\pi, k \\in \\mathbb{Z}$`,
            `D. $x = -\\frac{\\pi}{3} + k\\pi, k \\in \\mathbb{Z}$`
          ];
          answer = options[0]; // A
          hint = "Ta biết $\\tan(\\pi/3) = \\sqrt{3}$. Phương trình $\\tan x = \\tan \\alpha$ có nghiệm $x = \\alpha + k\\pi$.";
          solution = `Ta có: $\\tan x = \\sqrt{3} \\Longleftrightarrow \\tan x = \\tan\\left(\\frac{\\pi}{3}\\right) \\Longleftrightarrow x = \\frac{\\pi}{3} + k\\pi$ ($k \\in \\mathbb{Z}$).\nDo đó đáp án đúng là A.`;
        }
        break;
      }

      case "bai-5": { // Dãy số
        if (i <= 8) {
          const n = i;
          question = `Cho dãy số $(u_n)$ có số hạng tổng quát $u_n = 2n^2 + 3$. Tìm số hạng thứ $${n}$ ($u_{${n}}$) của dãy số.`;
          const val = 2 * n * n + 3;
          options = [
            `A. $${val}$`,
            `B. $${val - 2}$`,
            `C. $${val + 4}$`,
            `D. $${n * n}$`
          ];
          answer = options[0]; // A
          hint = "Thay giá trị $n =  " + n + " $ trực tiếp vào biểu thức số hạng tổng quát.";
          solution = `Số hạng $u_{${n}}$ tương ứng với $n = ${n}$:\n$u_{${n}} = 2 \\cdot (${n})^2 + 3 = 2 \\cdot ${n * n} + 3 = ${val}$.\nPhương án chính xác là A.`;
        } else if (i <= 16) {
          question = `Xét tính tăng, giảm của dãy số sau: $u_n = \\frac{1}{n + ${i - 8}}$.`;
          options = [
            `A. Dãy số giảm`,
            `B. Dãy số tăng`,
            `C. Dãy số không tăng không giảm`,
            `D. Dãy số vừa tăng vừa giảm`
          ];
          answer = options[0]; // A
          hint = "So sánh hai số hạng liên tiếp $u_n$ và $u_{n+1}$ hoặc nhận xét mẫu số.";
          solution = `Với dãy số $u_n = \\frac{1}{n + ${i - 8}}$, ta có mẫu số $n + ${i - 8}$ luôn tăng khi $n$ tăng.\nDo đó giá trị phân số $\\frac{1}{n + ${i - 8}}$ giảm dần.\nHay $u_{n+1} < u_n$ với mọi $n \\in \\mathbb{N}^*$, tức dãy số giảm. Phương án A là đúng.`;
        } else {
          question = `Dãy số nào dưới đây bị chặn dưới bởi số $0$?`;
          options = [
            `A. $u_n = n^2 + 1$`,
            `B. $u_n = -n$`,
            `C. $u_n = 5 - n$`,
            `D. $u_n = -2n^2$`
          ];
          answer = options[0]; // A
          hint = "Dãy số bị chặn dưới bởi số $m$ nếu $u_n \\ge m$ với mọi $n \\in \\mathbb{N}^*$.";
          solution = `Xét dãy số $u_n = n^2 + 1$. Vì $n \\ge 1$ nên $n^2 + 1 \\ge 2 > 0$ với mọi $n \\in \\mathbb{N}^*$.\nVậy dãy số này bị chặn dưới bởi $0$. Phương án đúng là A.`;
        }
        break;
      }

      case "bai-6": { // Cấp số cộng
        const step = i;
        if (i <= 8) {
          question = `Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = ${step}$ và công sai $d = 3$. Tìm số hạng $u_{5}$.`;
          const u5 = step + 4 * 3;
          options = [
            `A. $${u5}$`,
            `B. $${u5 - 3}$`,
            `C. $${u5 + 6}$`,
            `D. $15$`
          ];
          answer = options[0]; // A
          hint = "Sử dụng công thức số hạng tổng quát của cấp số cộng: $u_n = u_1 + (n-1)d$.";
          solution = `Theo công thức $u_n = u_1 + (n-1)d$:\n$u_5 = u_1 + 4d = ${step} + 4 \\cdot 3 = ${u5}$.\nĐáp án chính xác là A.`;
        } else if (i <= 16) {
          question = `Cho cấp số cộng $(u_n)$ có $u_1 = 2$ và $u_2 = ${2 + i - 7}$. Tìm công sai $d$.`;
          const d_val = i - 7;
          options = [
            `A. $d = ${d_val}$`,
            `B. $d = 2$`,
            `C. $d = -${d_val}$`,
            `D. $d = 0$`
          ];
          answer = options[0]; // A
          hint = "Công sai được tính bằng hiệu hai số hạng liên tiếp: $d = u_2 - u_1$.";
          solution = `Ta có $u_1 = 2$, $u_2 = ${2 + d_val}$.\nCông sai $d = u_2 - u_1 = ${2 + d_val} - 2 = ${d_val}$.\nPhương án đúng là A.`;
        } else {
          const k = i - 16;
          question = `Cho ba số: $2$, $x$, $10$ theo thứ tự lập thành một cấp số cộng. Tìm $x$.`;
          options = [
            `A. $x = 6$`,
            `B. $x = 4$`,
            `C. $x = 8$`,
            `D. $x = 12$`
          ];
          answer = options[0]; // A
          hint = "Ba số $a, b, c$ lập thành cấp số cộng khi và chỉ khi $a + c = 2b$.";
          solution = `Vì $2, x, 10$ là một cấp số cộng nên ta có:\n$2 + 10 = 2x \\Longleftrightarrow 2x = 12 \\Longleftrightarrow x = 6$.\nVậy phương án đúng là A.`;
        }
        break;
      }

      case "bai-7": { // Cấp số nhân
        if (i <= 8) {
          question = `Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = ${i}$ và công bội $q = 2$. Tìm số hạng thứ 3 ($u_3$).`;
          const u3 = i * 4;
          options = [
            `A. $${u3}$`,
            `B. $${u3 - 2}$`,
            `C. $${u3 + 4}$`,
            `D. $10$`
          ];
          answer = options[0]; // A
          hint = "Áp dụng công thức số hạng tổng quát cấp số nhân: $u_n = u_1 \\cdot q^{n-1}$.";
          solution = `Ta có: $u_3 = u_1 \\cdot q^2 = ${i} \\cdot 2^2 = ${i} \\cdot 4 = ${u3}$.\nDo đó, phương án A là đáp án đúng.`;
        } else if (i <= 16) {
          const q_val = i - 7;
          question = `Cho cấp số nhân $(u_n)$ có $u_1 = 1$ và $u_2 = ${q_val}$. Tìm công bội $q$.`;
          options = [
            `A. $q = ${q_val}$`,
            `B. $q = 2$`,
            `C. $q = 1/${q_val}$`,
            `D. $q = -${q_val}$`
          ];
          answer = options[0]; // A
          hint = "Công bội $q$ được xác định bằng tỷ số giữa hai số hạng liên tiếp: $q = u_2 / u_1$.";
          solution = `Ta có công bội: $q = \\frac{u_2}{u_1} = \\frac{${q_val}}{1} = ${q_val}$.\nVậy đáp án đúng là A.`;
        } else {
          question = `Tìm giá trị $y$ để ba số $3, y, 12$ theo thứ tự lập thành một cấp số nhân (với $y > 0$).`;
          options = [
            `A. $y = 6$`,
            `B. $y = 9$`,
            `C. $y = 7.5$`,
            `D. $y = 4$`
          ];
          answer = options[0]; // A
          hint = "Ba số dương $a, b, c$ lập thành cấp số nhân khi và chỉ khi $b^2 = ac$.";
          solution = `Theo tính chất cấp số nhân, ta có:\n$y^2 = 3 \\cdot 12 = 36$.\nVì $y > 0$ nên $y = \\sqrt{36} = 6$.\nVậy phương án đúng là A.`;
        }
        break;
      }

      case "bai-8": { // Mẫu số liệu ghép nhóm
        if (i <= 8) {
          const left = 10 * i;
          const right = left + 10;
          question = `Xác định giá trị đại diện $x$ của nhóm ghép nhóm $[${left}; ${right})$.`;
          const rep = (left + right) / 2;
          options = [
            `A. $x = ${rep}$`,
            `B. $x = ${left}$`,
            `C. $x = ${right}$`,
            `D. $x = 10$`
          ];
          answer = options[0]; // A
          hint = "Giá trị đại diện bằng trung bình cộng của mút trái và mút phải nhóm: $x = \\frac{a + b}{2}$.";
          solution = `Ta có giá trị đại diện:\n$x = \\frac{${left} + ${right}}{2} = ${rep}$.\nPhương án chính xác là A.`;
        } else if (i <= 16) {
          question = `Độ rộng (khoảng biến thiên) của một nhóm $[${i}; ${i + 5})$ trong bảng số liệu ghép nhóm bằng bao nhiêu?`;
          options = [
            `A. $5$`,
            `B. $10$`,
            `C. $${i}$`,
            `D. $${2 * i + 5}$`
          ];
          answer = options[0]; // A
          hint = "Độ rộng của nhóm $[a; b)$ được tính bằng hiệu $b - a$.";
          solution = `Độ rộng của nhóm $[${i}; ${i + 5})$ là:\n$h = (${i + 5}) - ${i} = 5$.\nĐáp án đúng là A.`;
        } else {
          question = `Cỡ mẫu $n$ của một mẫu số liệu ghép nhóm được xác định như thế nào?`;
          options = [
            `A. Bằng tổng tần số của tất cả các nhóm`,
            `B. Bằng trung bình cộng các tần số`,
            `C. Bằng số lượng nhóm ghép nhóm`,
            `D. Bằng tần số lớn nhất`
          ];
          answer = options[0]; // A
          hint = "Cỡ mẫu chính là tổng số lượng các quan sát thu được.";
          solution = `Cỡ mẫu $n$ luôn bằng tổng tần số của các nhóm trong bảng phân bố.\nDo đó chọn đáp án A.`;
        }
        break;
      }

      case "bai-9": { // Các số đặc trưng đo xu thế trung tâm
        if (i <= 8) {
          question = `Số đặc trưng nào sau đây của mẫu số liệu ghép nhóm tương ứng với giá trị có tần số tích lũy vượt qua mốc $50\\%$ (hay cỡ mẫu chia 2) lần đầu tiên?`;
          options = [
            `A. Trung vị ($M_e$)`,
            `B. Số trung bình ($\\bar{x}$)`,
            `C. Mốt ($M_o$)`,
            `D. Tứ phân vị thứ nhất ($Q_1$)`
          ];
          answer = options[0]; // A
          hint = "Số chia đôi mẫu số liệu thành hai phần bằng nhau chính là trung vị.";
          solution = `Theo định nghĩa trong thống kê ghép nhóm, trung vị $M_e$ là giá trị phân chia mẫu dữ liệu thành hai phần bằng nhau.\nNên phương án đúng là A.`;
        } else if (i <= 16) {
          question = `Công thức tính mốt $M_o$ của mẫu số liệu ghép nhóm được áp dụng dựa trên nhóm nào?`;
          options = [
            `A. Nhóm có tần số lớn nhất`,
            `B. Nhóm đầu tiên`,
            `C. Nhóm cuối cùng`,
            `D. Nhóm chứa trung vị`
          ];
          answer = options[0]; // A
          hint = "Mốt liên quan đến giá trị xuất hiện nhiều nhất.";
          solution = `Mốt $M_o$ của mẫu ghép nhóm được xác định dựa trên nhóm chứa mốt - là nhóm có tần số lớn nhất trong bảng phân bố.\nVậy đáp án đúng là A.`;
        } else {
          question = `Nếu tất cả các nhóm trong bảng ghép nhóm đều có cùng tần số bằng nhau thì khẳng định nào sau đây đúng?`;
          options = [
            `A. Số trung bình sẽ bằng giá trị đại diện ở nhóm chính giữa (nếu số nhóm lẻ)`,
            `B. Mẫu số liệu không có mốt cụ thể`,
            `C. Trung vị nằm ở nhóm chính giữa`,
            `D. Tất cả các phương án trên đều đúng`
          ];
          answer = options[3]; // D
          hint = "Hãy tưởng tượng tính đối xứng khi tần số phân bố đều.";
          solution = `Khi tần số của các nhóm hoàn toàn bằng nhau, mẫu số liệu mang tính đối xứng tuyệt đối. Lúc này:\n- Số trung bình trùng với tâm phân bố (giá trị đại diện ở nhóm giữa).\n- Không có một nhóm nào nổi trội hơn để làm mốt.\n- Trung vị phân đôi mẫu cũng nằm tại nhóm giữa.\nDo đó tất cả các đáp án đều đúng.`;
        }
        break;
      }

      case "bai-10": { // Đường thẳng và mặt phẳng trong không gian
        if (i <= 8) {
          question = `Có bao nhiêu cách phổ biến để xác định duy nhất một mặt phẳng trong không gian?`;
          options = [
            `A. $4$ cách`,
            `B. $3$ cách`,
            `C. $2$ cách`,
            `D. $1$ cách`
          ];
          answer = options[0]; // A
          hint = "Xem lại các tiên đề hình học không gian: qua 3 điểm, qua đường thẳng và điểm, qua 2 đường cắt nhau/song song.";
          solution = `Có 4 cách xác định duy nhất một mặt phẳng:\n1. Qua ba điểm không thẳng hàng.\n2. Qua một đường thẳng và một điểm không thuộc đường thẳng đó.\n3. Qua hai đường thẳng cắt nhau.\n4. Qua hai đường thẳng song song.\nVậy đáp án đúng là A.`;
        } else if (i <= 16) {
          question = `Cho hình chóp đáy tứ giác $S.ABCD$. Mặt phẳng $(SAC)$ và mặt phẳng $(SBD)$ cắt nhau theo giao tuyến là đường thẳng nào?`;
          options = [
            `A. Đường thẳng $SO$ (với $O = AC \\cap BD$)`,
            `B. Đường thẳng $SA$`,
            `C. Đường thẳng $SD$`,
            `D. Không cắt nhau`
          ];
          answer = options[0]; // A
          hint = "Tìm các điểm chung của hai mặt phẳng. Điểm $S$ là chung, giao điểm của hai đường chéo đáy $O$ cũng là chung.";
          solution = `Mặt phẳng $(SAC)$ và $(SBD)$ có:\n- Điểm $S$ là điểm chung thứ nhất.\n- Gọi $O = AC \\cap BD$ là giao điểm hai đường chéo ở đáy, khi đó $O \\in AC \\subset (SAC)$ và $O \\in BD \\subset (SBD)$, nên $O$ là điểm chung thứ hai.\nDo đó, giao tuyến chính là đường thẳng $SO$. Phương án đúng là A.`;
        } else {
          question = `Nếu ba điểm phân biệt cùng thuộc hai mặt phẳng phân biệt $(P)$ và $(Q)$ thì ba điểm đó phải:`;
          options = [
            `A. Thẳng hàng`,
            `B. Tạo thành tam giác đều`,
            `C. Trùng nhau`,
            `D. Không đồng phẳng`
          ];
          answer = options[0]; // A
          hint = "Giao tuyến của hai mặt phẳng phân biệt là một đường thẳng.";
          solution = `Nếu hai mặt phẳng phân biệt cắt nhau, giao tuyến của chúng là duy nhất một đường thẳng.\nDo đó, mọi điểm chung của hai mặt phẳng phải cùng nằm trên giao tuyến này, tức là ba điểm đó phải thẳng hàng.\nDo đó chọn A.`;
        }
        break;
      }

      case "bai-11": { // Hai đường thẳng song song
        if (i <= 8) {
          question = `Trong không gian, hai đường thẳng không có điểm chung thì chúng có thể ở vị trí tương đối nào?`;
          options = [
            `A. Song song hoặc chéo nhau`,
            `B. Chỉ có thể song song`,
            `C. Chỉ có thể chéo nhau`,
            `D. Cắt nhau hoặc trùng nhau`
          ];
          answer = options[0]; // A
          hint = "Hãy chú ý đến yếu tố đồng phẳng: nếu đồng phẳng thì song song, nếu không đồng phẳng thì chéo nhau.";
          solution = `Trong không gian, hai đường thẳng không có điểm chung có hai khả năng:\n- Nếu chúng cùng nằm trên một mặt phẳng (đồng phẳng): Chúng song song.\n- Nếu chúng không cùng nằm trên mặt phẳng nào: Chúng chéo nhau.\nDo đó đáp án là A.`;
        } else if (i <= 16) {
          question = `Trong không gian, qua một điểm nằm ngoài đường thẳng $d$ cho trước, có bao nhiêu đường thẳng song song với $d$?`;
          options = [
            `A. Duy nhất $1$ đường thẳng`,
            `B. Vô số đường thẳng`,
            `C. Không có đường thẳng nào`,
            `D. Có $2$ đường thẳng`
          ];
          answer = options[0]; // A
          hint = "Đây là nội dung của tiên đề Ơ-clit về đường thẳng song song mở rộng trong không gian.";
          solution = `Theo tiên đề thừa nhận: Trong không gian, qua một điểm nằm ngoài đường thẳng cho trước, có một và chỉ một đường thẳng song song với đường thẳng đó.\nPhương án chính xác là A.`;
        } else {
          question = `Cho ba mặt phẳng $(P), (Q), (R)$ cắt nhau theo ba giao tuyến phân biệt $a, b, c$. Định lý ba đường giao tuyến khẳng định rằng:`;
          options = [
            `A. Ba giao tuyến đó đôi một song song hoặc đồng quy`,
            `B. Ba giao tuyến đó phải vuông góc với nhau`,
            `C. Ba giao tuyến đó luôn cắt nhau tạo thành tam giác`,
            `D. Ba giao tuyến đó đồng phẳng`
          ];
          answer = options[0]; // A
          hint = "Xem lại Định lý về ba đường giao tuyến cắt nhau.";
          solution = `Định lý ba đường giao tuyến (Định lý giao tuyến song song/đồng quy):\nNếu ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến đó hoặc đôi một song song, hoặc đồng quy tại một điểm.\nDo đó phương án đúng là A.`;
        }
        break;
      }

      case "bai-12": { // Đường thẳng và mặt phẳng song song
        if (i <= 8) {
          question = `Điều kiện đủ để đường thẳng $d$ song song với mặt phẳng $(\\alpha)$ là gì?`;
          options = [
            `A. $d$ không nằm trong $(\\alpha)$ và song song với một đường thẳng $d'$ nằm trong $(\\alpha)$`,
            `B. $d$ có ít nhất hai điểm chung với $(\\alpha)$`,
            `C. $d$ vuông góc với một đường thẳng thuộc $(\\alpha)$`,
            `D. $d$ song song với hình chiếu của nó trên $(\\alpha)$`
          ];
          answer = options[0]; // A
          hint = "Đây là định lý chứng minh đường thẳng song song mặt phẳng cơ bản nhất.";
          solution = `Theo định lý chứng minh: Để chứng minh đường thẳng $d \\parallel (\\alpha)$, ta chứng minh:\n1. $d \\not\\subset (\\alpha)$.\n2. Tồn tại $d' \\subset (\\alpha)$ sao cho $d \\parallel d'$.\nVậy đáp án A là chính xác.`;
        } else if (i <= 16) {
          question = `Nếu đường thẳng $a$ song song với mặt phẳng $(P)$ thì mặt phẳng $(Q)$ chứa $a$ cắt $(P)$ theo giao tuyến $b$ sẽ thỏa mãn:`;
          options = [
            `A. $b \\parallel a$`,
            `B. $b$ cắt $a$`,
            `C. $b$ chéo $a$`,
            `D. $b$ trùng $a$`
          ];
          answer = options[0]; // A
          hint = "Đây là tính chất bảo toàn phương song song qua phép chiếu giao tuyến.";
          solution = `Theo tính chất: Nếu đường thẳng $a \\parallel (P)$, một mặt phẳng $(Q)$ chứa $a$ cắt $(P)$ theo giao tuyến $b$ thì giao tuyến $b$ phải song song với $a$.\nDo đó đáp án là A.`;
        } else {
          question = `Cho hai đường thẳng chéo nhau $a$ và $b$. Có bao nhiêu mặt phẳng chứa đường thẳng $a$ và song song với đường thẳng $b$?`;
          options = [
            `A. Duy nhất $1$ mặt phẳng`,
            `B. Vô số mặt phẳng`,
            `C. Không có mặt phẳng nào`,
            `D. Có đúng $2$ mặt phẳng`
          ];
          answer = options[0]; // A
          hint = "Hãy dựng đường thẳng qua một điểm trên $a$ và song song với $b$ để xác định mặt phẳng.";
          solution = `Để dựng mặt phẳng chứa $a$ và song song với $b$:\n- Lấy một điểm $M$ bất kỳ trên $a$.\n- Qua $M$, dựng đường thẳng $b'$ song song với $b$.\n- Mặt phẳng tạo bởi hai đường thẳng cắt nhau $a$ và $b'$ chính là mặt phẳng duy nhất cần tìm.\nDo đó phương án đúng là A.`;
        }
        break;
      }

      case "bai-15": { // Giới hạn của dãy số
        if (i <= 8) {
          const k = i;
          question = `Tính giới hạn của dãy số: $L = \\lim \\frac{${k}n + 5}{n - 2}$.`;
          options = [
            `A. $L = ${k}$`,
            `B. $L = 0$`,
            `C. $L = -5/2$`,
            `D. $L = +\\infty$`
          ];
          answer = options[0]; // A
          hint = "Chia cả tử và mẫu cho $n$ rồi lấy giới hạn khi $n$ tiến ra dương vô cực.";
          solution = `Ta biến đổi:\n$\\lim \\frac{${k}n + 5}{n - 2} = \\lim \\frac{${k} + 5/n}{1 - 2/n} = \\frac{${k} + 0}{1 - 0} = ${k}$.\nPhương án chính xác là A.`;
        } else if (i <= 16) {
          const power = i - 8;
          question = `Dãy số nào sau đây có giới hạn bằng $0$?`;
          options = [
            `A. $u_n = \\left(\\frac{1}{2}\\right)^n$`,
            `B. $u_n = 2^n$`,
            `C. $u_n = \\frac{n^2 + 1}{n}$`,
            `D. $u_n = n`
          ];
          answer = options[0]; // A
          hint = "Dãy số lũy thừa $q^n$ có giới hạn bằng 0 khi và chỉ khi $|q| < 1$.";
          solution = `Dãy số $u_n = \\left(\\frac{1}{2}\\right)^n$ có cơ số $q = \\frac{1}{2}$ thỏa mãn $|q| < 1$.\nDo đó theo lý thuyết giới hạn đặc biệt: $\\lim \\left(\\frac{1}{2}\\right)^n = 0$.\nVậy phương án A là đúng.`;
        } else {
          question = `Tính tổng $S$ của cấp số nhân lùi vô hạn có số hạng đầu $u_1 = ${i - 15}$ và công bội $q = 1/3$.`;
          const u1_val = i - 15;
          const S_val = (u1_val * 3) / 2;
          options = [
            `A. $S = ${S_val}$`,
            `B. $S = ${u1_val * 3}$`,
            `C. $S = ${u1_val}$`,
            `D. $S = +\\infty$`
          ];
          answer = options[0]; // A
          hint = "Áp dụng công thức tổng cấp số nhân lùi vô hạn: $S = \\frac{u_1}{1 - q}$.";
          solution = `Với $u_1 = ${u1_val}$ và $q = 1/3$ ($|q| < 1$):\n$S = \\frac{${u1_val}}{1 - 1/3} = \\frac{${u1_val}}{2/3} = \\frac{${u1_val * 3}}{2} = ${S_val}$.\nĐáp án chính xác là A.`;
        }
        break;
      }

      case "bai-16": { // Giới hạn của hàm số
        if (i <= 8) {
          const x0 = i % 4;
          question = `Tính giới hạn trực tiếp: $L = \\lim_{x \\to ${x0}} (x^2 + 2x - 1)$.`;
          const ansVal = x0 * x0 + 2 * x0 - 1;
          options = [
            `A. $L = ${ansVal}$`,
            `B. $L = 0$`,
            `C. $L = ${ansVal + 2}$`,
            `D. $L = 5$`
          ];
          answer = options[0]; // A
          hint = "Đây là hàm đa thức liên tục, có thể tìm giới hạn bằng cách thế trực tiếp $x = x_0$.";
          solution = `Hàm số $f(x) = x^2 + 2x - 1$ là hàm đa thức liên tục trên $\\mathbb{R}$.\nDo đó giới hạn tại $x = ${x0}$ bằng:\n$L = f(${x0}) = (${x0})^2 + 2 \\cdot ${x0} - 1 = ${ansVal}$.\nDo đó chọn A.`;
        } else if (i <= 16) {
          const shift = i - 8;
          question = `Tính giới hạn dạng vô định $\\frac{0}{0}$: $L = \\lim_{x \\to ${shift}} \\frac{x^2 - ${shift * shift}}{x - ${shift}}$.`;
          const doubleVal = shift * 2;
          options = [
            `A. $L = ${doubleVal}$`,
            `B. $L = 0$`,
            `C. $L = ${shift}$`,
            `D. Giới hạn không tồn tại`
          ];
          answer = options[0]; // A
          hint = "Phân tích tử số thành nhân tử $(x - a)(x + a)$ để triệt tiêu lượng vô định $(x - a)$.";
          solution = `Ta phân tích tử số:\n$x^2 - ${shift * shift} = (x - ${shift})(x + ${shift})$.\nVới $x \\ne ${shift}$, rút gọn phân thức:\n$\\frac{(x - ${shift})(x + ${shift})}{x - ${shift}} = x + ${shift}$.\nLấy giới hạn:\n$L = \\lim_{x \\to ${shift}} (x + ${shift}) = ${shift} + ${shift} = ${doubleVal}$.\nVậy đáp án A là đúng.`;
        } else {
          question = `Tính giới hạn vô cực của hàm số: $L = \\lim_{x \\to +\\infty} \\frac{3x^2 + x - 1}{x^2 + 2}$.`;
          options = [
            `A. $L = 3$`,
            `B. $L = 0$`,
            `C. $L = +\\infty$`,
            `D. $L = 1/2$`
          ];
          answer = options[0]; // A
          hint = "Chia cả tử và mẫu cho lũy thừa cao nhất $x^2$ rồi lấy giới hạn khi $x$ tiến ra vô cực.";
          solution = `Chia tử và mẫu cho $x^2$:\n$\\lim_{x \\to +\\infty} \\frac{3 + 1/x - 1/x^2}{1 + 2/x^2} = \\frac{3 + 0 - 0}{1 + 0} = 3$.\nDo đó đáp án A là đúng.`;
        }
        break;
      }

      default: { // Fallback general math questions if unknown lesson
        question = `Câu hỏi trắc nghiệm Toán học số ${i} về bài học: ${lessonTitle}.`;
        options = ["A. Phương án đúng", "B. Phương án sai 1", "C. Phương án sai 2", "D. Phương án sai 3"];
        answer = options[0];
        hint = `Xem lại lý thuyết trọng tâm của bài: ${lessonTitle}.`;
        solution = `Đây là lời giải chi tiết cho câu hỏi trắc nghiệm số ${i} của bài học ${lessonTitle}. Đáp án đúng là A.`;
      }
    }

    exercises.push({
      id: makeId("mc", i),
      type: "multiple_choice",
      question,
      options,
      answer,
      hint,
      solution
    });
  }

  // ==========================================
  // PHASE 2: 4 TRUE / FALSE QUESTIONS (25-28)
  // ==========================================
  for (let i = 1; i <= 4; i++) {
    let question = "";
    let answer = "";
    let hint = "";
    let solution = "";

    switch (lessonId) {
      case "bai-1":
        if (i === 1) {
          question = "Hệ thức lượng giác cơ bản: Với mọi số thực $\\alpha$ làm cho các biểu thức có nghĩa, ta luôn có $\\tan \\alpha \\cdot \\cot \\alpha = 1$. Mệnh đề này Đúng hay Sai?";
          answer = "Đúng";
          hint = "Xem lại công thức liên hệ giữa tang và cotang: $\\tan \\alpha = \\sin\\alpha/\\cos\\alpha$ và $\\cot \\alpha = \\cos\\alpha/\\sin\\alpha$.";
          solution = "Theo định nghĩa lượng giác:\n$\\tan \\alpha \\cdot \\cot \\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} \\cdot \\frac{\\cos\\alpha}{\\sin\\alpha} = 1$.\nMệnh đề này hoàn toàn ĐÚNG.";
        } else if (i === 2) {
          question = "Góc lượng giác có số đo bằng $\\pi/2$ radian tương ứng với góc có số đo là $90^\\circ$. Mệnh đề này Đúng hay Sai?";
          answer = "Đúng";
          hint = "Áp dụng tỷ lệ đổi giữa độ và radian: $\\pi$ radian tương ứng với $180^\circ$.";
          solution = "Ta đổi số đo: $\\pi/2$ rad $= (\\pi/2 \\cdot 180/\\pi)^\\circ = 90^\\circ$.\nDo đó mệnh đề này là ĐÚNG.";
        } else if (i === 3) {
          question = "Giá trị của cosin của một góc lượng giác bất kì luôn luôn là một số dương. Mệnh đề này Đúng hay Sai?";
          answer = "Sai";
          hint = "Xét góc lượng giác nằm ở góc phần tư thứ II hoặc thứ III trên đường tròn lượng giác.";
          solution = "Giá trị $\\cos \\alpha$ có thể âm, bằng 0, hoặc dương tùy vào góc phần tư.\nVí dụ $\\cos(180^\\circ) = -1 < 0$. Do đó mệnh đề trên là SAI.";
        } else {
          question = "Độ dài của cung tròn có số đo góc ở tâm bằng $\\alpha$ (độ) trên đường tròn bán kính $R$ là $l = R \\cdot \\alpha$. Mệnh đề này Đúng hay Sai?";
          answer = "Sai";
          hint = "Công thức $l = R \\cdot \\alpha$ chỉ áp dụng khi góc $\\alpha$ đo bằng đơn vị radian.";
          solution = "Công thức tính độ dài cung tròn $l = R \\cdot \\alpha$ bắt buộc số đo góc $\\alpha$ phải ở đơn vị Radian.\nNếu là độ, công thức phải là $l = \\frac{\\pi R a}{180}$. Do đó mệnh đề trên là SAI.";
        }
        break;

      case "bai-2":
        if (i === 1) {
          question = "Công thức cộng của hàm số sin là: $\\sin(a+b) = \\sin a \\cos b + \\cos a \\sin b$. Mệnh đề này Đúng hay Sai?";
          answer = "Đúng";
          hint = "Công thức cộng sin tuân theo quy luật 'sin thì sin cos cos sin'.";
          solution = "Đây là công thức cộng lượng giác cơ bản và chính xác đối với hàm số sin. Mệnh đề ĐÚNG.";
        } else if (i === 2) {
          question = "Công thức nhân đôi đối với cosin là: $\\cos 2a = 2 \\cos a \\sin a$. Mệnh đề này Đúng hay Sai?";
          answer = "Sai";
          hint = "Công thức nhân đôi của sin mới là $2\\sin a\\cos a$.";
          solution = "Công thức nhân đôi của cosin là $\\cos 2a = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$.\nBiểu thức $2\\cos a\\sin a$ là của $\\sin 2a$. Nên mệnh đề trên là SAI.";
        } else if (i === 3) {
          question = "Công thức hạ bậc cho bình phương của sin là: $\\sin^2 a = \\frac{1 - \\cos 2a}{2}$. Mệnh đề này Đúng hay Sai?";
          answer = "Đúng";
          hint = "Nhớ lại hệ quả hạ bậc rút ra từ công thức nhân đôi $\\cos 2a = 1 - 2\\sin^2 a$.";
          solution = "Ta có $\\cos 2a = 1 - 2\\sin^2 a \\Longleftrightarrow 2\\sin^2 a = 1 - \\cos 2a \\Longleftrightarrow \\sin^2 a = \\frac{1 - \\cos 2a}{2}$. Mệnh đề ĐÚNG.";
        } else {
          question = "Với mọi số thực $a$ và $b$, ta luôn có: $\\cos(a-b) = \\cos a \\cos b - \\sin a \\sin b$. Mệnh đề này Đúng hay Sai?";
          answer = "Sai";
          hint = "Chú ý dấu ở vế phải công thức cộng cosin của một hiệu.";
          solution = "Công thức đúng của một hiệu cosin phải là dấu cộng ở vế phải:\n$\\cos(a-b) = \\cos a \\cos b + \\sin a \\sin b$.\nMệnh đề trên dùng dấu trừ là SAI.";
        }
        break;

      case "bai-6":
        if (i === 1) {
          question = "Một dãy số được gọi là cấp số cộng khi hiệu của hai số hạng liên tiếp bất kì $u_{n+1} - u_n$ luôn là một hằng số không đổi. Mệnh đề này Đúng hay Sai?";
          answer = "Đúng";
          hint = "Đây là định nghĩa gốc của cấp số cộng với hằng số $d$.";
          solution = "Đúng. Hằng số không đổi đó chính là công sai $d$ của cấp số cộng.";
        } else if (i === 2) {
          question = "Cho cấp số cộng có số hạng đầu $u_1 = 5$, công sai $d = 0$ thì các số hạng của dãy luôn bằng $5$. Mệnh đề này Đúng hay Sai?";
          answer = "Đúng";
          hint = "Hãy cộng $0$ vào mỗi số hạng tiếp theo.";
          solution = "Đúng. Khi công sai $d = 0$, ta có $u_n = 5 + (n-1)\\cdot 0 = 5$ với mọi $n$. Dãy số này gọi là dãy hằng.";
        } else if (i === 3) {
          question = "Tổng $n$ số hạng đầu tiên của một cấp số cộng luôn được tính bằng công thức $S_n = n \\cdot u_1 + d$. Mệnh đề này Đúng hay Sai?";
          answer = "Sai";
          hint = "Xem lại công thức tính tổng $S_n$ chứa cả số hạng đầu, công sai và cỡ mẫu.";
          solution = "Công thức đúng của tổng cấp số cộng là $S_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n[2u_1 + (n-1)d]}{2}$. Công thức đề bài cho là hoàn toàn SAI.";
        } else {
          question = "Dãy số lẻ: $1, 3, 5, 7, 9, ...$ là một cấp số cộng với công sai $d = 2$. Mệnh đề này Đúng hay Sai?";
          answer = "Đúng";
          hint = "Tính hiệu của các số hạng liên tiếp.";
          solution = "Ta thấy $3 - 1 = 2$, $5 - 3 = 2$, $7 - 5 = 2$, v.v. Hiệu số luôn bằng $2$. Nên dãy số lẻ này là một cấp số cộng với công sai $d=2$. Mệnh đề ĐÚNG.";
        }
        break;

      default:
        // Default True/False for other lessons
        if (i % 2 === 1) {
          question = `Xét tính Đúng/Sai của khẳng định toán học sau đối với nội dung bài học "${lessonTitle}": "Công thức tính toán cơ bản của chủ đề luôn áp dụng cho mọi số thực thuộc tập xác định."`;
          answer = "Đúng";
          hint = "Tập xác định chính là tập chứa các giá trị mà công thức toán học có nghĩa.";
          solution = `Mệnh đề hoàn toàn chính xác vì theo định nghĩa, tập xác định là tập hợp các giá trị đầu vào làm cho công thức/hàm số có nghĩa và tính toán được.`;
        } else {
          question = `Xét khẳng định sau: "Trong chương trình Toán 11 mới, các định lý về chủ đề ${lessonTitle} chỉ áp dụng cho các bài toán thực tế mà không có ý nghĩa lý thuyết thuần túy."`;
          answer = "Sai";
          hint = "Toán học luôn song hành giữa lý thuyết cơ bản và ứng dụng thực tiễn.";
          solution = `Khẳng định trên là sai. Toán học luôn đề cao cả lý thuyết nền tảng (chứng minh định lý, tính chất hệ quả) và các bài toán mô hình hóa ứng dụng thực tế.`;
        }
    }

    exercises.push({
      id: makeId("tf", i),
      type: "true_false",
      question,
      options: ["Đúng", "Sai"],
      answer,
      hint,
      solution
    });
  }

  // ==========================================
  // PHASE 3: 4 FILL IN THE BLANK QUESTIONS (29-32)
  // ==========================================
  for (let i = 1; i <= 4; i++) {
    let question = "";
    let answer = "";
    let hint = "";
    let solution = "";

    switch (lessonId) {
      case "bai-1":
        if (i === 1) {
          question = "Tính giá trị của biểu thức lượng giác đơn giản sau: $T = \\sin^2(15^\\circ) + \\sin^2(75^\\circ)$ (chỉ nhập phần số nguyên).";
          answer = "1";
          hint = "Sử dụng tính chất phụ chéo: $\\sin(75^\circ) = \\cos(15^\circ)$ và hằng đẳng thức cơ bản.";
          solution = "Vì $15^\\circ + 75^\\circ = 90^\\circ$ nên $\\sin(75^\\circ) = \\cos(15^\\circ)$.\nKhi đó:\n$T = \\sin^2(15^\\circ) + \\cos^2(15^\\circ) = 1$.\nVậy đáp án là 1.";
        } else if (i === 2) {
          question = "Tìm độ dài cung tròn (theo cm, làm tròn thành số nguyên gần nhất) của đường tròn bán kính $R = 10$ cm có số đo bằng $3$ radian.";
          answer = "30";
          hint = "Áp dụng công thức $l = R \\cdot \\alpha$.";
          solution = "Ta có độ dài cung tròn là:\n$l = 10 \\cdot 3 = 30$ cm.\nVậy đáp án là 30.";
        } else if (i === 3) {
          question = "Cho góc lượng giác $\\alpha$ thỏa mãn $\\tan \\alpha = 2$ và $\\cot \\alpha = x$. Tìm giá trị của số thực $x$ (nhập dưới dạng số thập phân, ví dụ: 0.5).";
          answer = "0.5";
          hint = "Áp dụng công thức $\\tan \\alpha \\cdot \\cot \\alpha = 1$.";
          solution = "Ta có: $\\cot \\alpha = \\frac{1}{\\tan \\alpha} = \\frac{1}{2} = 0.5$.\nĐáp án là 0.5.";
        } else {
          question = "Biết rằng $\\sin^2 \\alpha = 0.36$. Tính giá trị của biểu thức $\\cos^2 \\alpha$ (nhập dưới dạng số thập phân, ví dụ: 0.64).";
          answer = "0.64";
          hint = "Sử dụng hệ thức lượng giác cơ bản $\\sin^2 \\alpha + \\cos^2 \\alpha = 1$.";
          solution = "Ta có: $\\cos^2 \\alpha = 1 - \\sin^2 \\alpha = 1 - 0.36 = 0.64$.\nĐáp án là 0.64.";
        }
        break;

      case "bai-6":
        if (i === 1) {
          question = "Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 3$ và công sai $d = 5$. Tìm số hạng thứ 10 ($u_{10}$) (chỉ nhập đáp án là một số nguyên).";
          answer = "48";
          hint = "Áp dụng công thức $u_{10} = u_1 + 9d$.";
          solution = "Số hạng thứ 10 của cấp số cộng là:\n$u_{10} = u_1 + 9d = 3 + 9 \\cdot 5 = 3 + 45 = 48$.\nĐáp án là 48.";
        } else if (i === 2) {
          question = "Cho ba số lập thành cấp số cộng: $5$, $x$, $15$. Tìm giá trị của $x$.";
          answer = "10";
          hint = "Sử dụng tính chất số ở giữa bằng trung bình cộng của hai số hai bên.";
          solution = "Theo tính chất cấp số cộng:\n$x = \\frac{5 + 15}{2} = \\frac{20}{2} = 10$.\nĐáp án là 10.";
        } else if (i === 3) {
          question = "Cho cấp số cộng có số hạng đầu $u_1 = 2$, công sai $d = 4$. Tính tổng của 5 số hạng đầu tiên ($S_5$).";
          answer = "50";
          hint = "Áp dụng công thức $S_5 = \\frac{5 \\cdot (2u_1 + 4d)}{2}$.";
          solution = "Áp dụng công thức:\n$S_5 = \\frac{5 \\cdot [2 \\cdot 2 + 4 \\cdot 4]}{2} = \\frac{5 \\cdot [4 + 16]}{2} = \\frac{5 \\cdot 20}{2} = 50$.\nĐáp án là 50.";
        } else {
          question = "Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 1$ và số hạng thứ tư $u_4 = 10$. Tìm công sai $d$ (chỉ nhập phần số nguyên hoặc số thập phân).";
          answer = "3";
          hint = "Ta có $u_4 = u_1 + 3d$. Giải tìm d.";
          solution = "Ta có: $u_4 = u_1 + 3d \\Longleftrightarrow 10 = 1 + 3d \\Longleftrightarrow 3d = 9 \\Longleftrightarrow d = 3$.\nĐáp án là 3.";
        }
        break;

      case "bai-15":
        if (i === 1) {
          question = "Tính giới hạn của dãy số: $\\lim \\frac{4n^2 + 1}{2n^2 - n}$ (chỉ nhập phần số nguyên).";
          answer = "2";
          hint = "Chia cả tử và mẫu cho $n^2$ rồi lấy giới hạn.";
          solution = "Chia cả tử và mẫu cho $n^2$:\n$\\lim \\frac{4 + 1/n^2}{2 - 1/n} = \\frac{4 + 0}{2 - 0} = 2$.\nĐáp án là 2.";
        } else if (i === 2) {
          question = "Tìm giới hạn của dãy số không đổi: $\\lim 2026$.";
          answer = "2026";
          hint = "Giới hạn của một hằng số $C$ luôn bằng chính hằng số đó.";
          solution = "Theo định lý giới hạn cơ bản: $\\lim C = C$. Ở đây $C = 2026$, nên $\\lim 2026 = 2026$.";
        } else if (i === 3) {
          question = "Tính tổng của cấp số nhân lùi vô hạn có số hạng đầu $u_1 = 6$ và công bội $q = 0.5$ (chỉ nhập một số nguyên).";
          answer = "12";
          hint = "Dùng công thức tổng $S = \\frac{u_1}{1 - q}$.";
          solution = "Áp dụng công thức:\n$S = \\frac{6}{1 - 0.5} = \\frac{6}{0.5} = 12$.\nĐáp án là 12.";
        } else {
          question = "Tính giới hạn của dãy số: $\\lim \\left(\\frac{1}{n^2} + 5\\right)$.";
          answer = "5";
          hint = "Ta biết $\\lim(1/n^2) = 0$.";
          solution = "Ta có: $\\lim \\left(\\frac{1}{n^2} + 5\\right) = \\lim\\frac{1}{n^2} + \\lim 5 = 0 + 5 = 5$.\nĐáp án là 5.";
        }
        break;

      default:
        // Default Fill-in-the-blank questions
        question = `Tính giá trị biểu thức toán học số ${i} của bài học "${lessonTitle}". Cho biết giá trị cần tìm là số thực bằng ${i * 5}.`;
        answer = `${i * 5}`;
        hint = `Đáp án là một số nguyên bằng ${i * 5}. Hãy nhập con số này.`;
        solution = `Lời giải chi tiết: Theo phân tích lý thuyết, giá trị cần tìm của biểu thức trong câu hỏi chính xác là ${i * 5}.`;
    }

    exercises.push({
      id: makeId("fb", i),
      type: "fill_blank",
      question,
      hint,
      solution,
      answer
    });
  }

  return exercises;
}
