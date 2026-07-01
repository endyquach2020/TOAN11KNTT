import { Chapter } from "../types";
import { generateExercisesForLesson } from "./exercisePool";

const rawChaptersData: Chapter[] = [
  {
    id: "chuong-1",
    title: "Chương I: Hàm số lượng giác & Phương trình lượng giác",
    description: "Khám phá góc lượng giác, công thức biến đổi lượng giác, khảo sát hàm số lượng giác và giải các phương trình lượng giác cơ bản.",
    lessons: [
      {
        id: "bai-1",
        title: "Bài 1: Giá trị lượng giác của góc lượng giác",
        focusPoints: [
          {
            title: "1. Khái niệm góc lượng giác & Số đo",
            content: "Khi tia $Om$ quay quanh điểm $O$ từ tia đầu $Ou$ đến tia cuối $Ov$ theo một chiều nhất định (chiều dương là ngược chiều kim đồng hồ, chiều âm là cùng chiều kim đồng hồ), ta thu được một góc lượng giác, kí hiệu là $(Ou, Ov)$. Số đo góc lượng giác này có thể là bất kì số thực nào (độ hoặc radian).",
            formula: "\\text{sd}(Ou, Ov) = \\alpha^\\circ + k \\cdot 360^\\circ \\quad \\text{hoặc} \\quad \\text{sd}(Ou, Ov) = \\alpha + k \\cdot 2\\pi \\quad (k \\in \\mathbb{Z})"
          },
          {
            title: "2. Hệ thức Chasles (Sát-lơ)",
            content: "Với ba tia $Ou, Ov, Ow$ bất kì, ta luôn có hệ thức lượng giác giữa các góc lượng giác biểu diễn qua hệ thức sau:",
            formula: "\\text{sd}(Ou, Ov) + \\text{sd}(Ov, Ow) = \\text{sd}(Ou, Ow) + k \\cdot 2\\pi \\quad (k \\in \\mathbb{Z})"
          },
          {
            title: "3. Đơn vị đo góc & Độ dài cung tròn",
            content: "Để đổi đơn vị giữa độ (degree) và radian (rad), ta sử dụng liên hệ: $180^\\circ = \\pi$ rad. Với một cung tròn có bán kính $R$ và số đo góc ở tâm bằng $\\alpha$ (radian), độ dài $l$ của cung tròn được tính bằng tích bán kính và số đo góc đó.",
            formula: "1^\\circ = \\frac{\\pi}{180} \\text{ rad} \\quad \\Longleftrightarrow \\quad 1 \\text{ rad} = \\left(\\frac{180}{\\pi}\\right)^\\circ \\quad ; \\quad l = R \\cdot \\alpha"
          },
          {
            title: "4. Giá trị lượng giác & Công thức cơ bản",
            content: "Từ tọa độ $M(x; y)$ trên đường tròn lượng giác có tâm là gốc tọa độ $O$ và bán kính bằng $1$, ta định nghĩa các giá trị $\\cos, \\sin, \\tan, \\cot$. Các hằng đẳng thức lượng giác cơ bản gồm:",
            formula: "\\sin^2\\alpha + \\cos^2\\alpha = 1 \\quad ; \\quad 1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha} \\quad ; \\quad 1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha} \\quad ; \\quad \\tan\\alpha \\cdot \\cot\\alpha = 1"
          },
          {
            title: "5. Góc liên quan đặc biệt (Đối, Bù, Phụ, Hơn kém $\\pi$)",
            content: "Sử dụng quy tắc 'Cos đối, Sin bù, Phụ chéo, Khác pi tang':\n- Đối: $\\cos(-\\alpha) = \\cos(\\alpha)$, $\\sin(-\\alpha) = -\\sin(\\alpha)$\n- Bù: $\\sin(\\pi - \\alpha) = \\sin(\\alpha)$, $\\cos(\\pi - \\alpha) = -\\cos(\\alpha)$\n- Phụ: $\\sin(\\frac{\\pi}{2} - \\alpha) = \\cos(\\alpha)$, $\\cos(\\frac{\\pi}{2} - \\alpha) = \\sin(\\alpha)$\n- Hơn kém $\\pi$: $\\sin(\\alpha + \\pi) = -\\sin(\\alpha)$, $\\cos(\\alpha + \\pi) = -\\cos(\\alpha)$, $\\tan(\\alpha + \\pi) = \\tan(\\alpha)$"
          }
        ],
        exercises: [
          {
            id: "b1-ex1",
            question: "Đổi góc $150^\\circ$ sang đơn vị radian.",
            options: ["A. $5\\pi/6$", "B. $2\\pi/3$", "C. $3\\pi/4$", "D. $5\\pi/4$"],
            answer: "A. $5\\pi/6$",
            hint: "Áp dụng công thức đổi từ độ sang radian: $\\alpha$ (rad) = $a^\\circ \\cdot (\\pi / 180^\\circ)$.",
            solution: "Ta có: $150^\\circ = 150 \\cdot \\frac{\\pi}{180} \\text{ rad} = \\frac{5\\pi}{6} \\text{ rad}$. Vậy phương án đúng là A."
          },
          {
            id: "b1-ex2",
            question: "Cho $\\sin(\\alpha) = 3/5$ và $90^\\circ < \\alpha < 180^\\circ$. Tính $\\cos(\\alpha)$ và $\\tan(\\alpha)$.",
            options: ["A. $\\cos(\\alpha) = 4/5$, $\\tan(\\alpha) = 3/4$", "B. $\\cos(\\alpha) = -4/5$, $\\tan(\\alpha) = -3/4$", "C. $\\cos(\\alpha) = -4/5$, $\\tan(\\alpha) = -4/3$", "D. $\\cos(\\alpha) = 4/5$, $\\tan(\\alpha) = -3/4$"],
            answer: "B. $\\cos(\\alpha) = -4/5$, $\\tan(\\alpha) = -3/4$",
            hint: "Dùng công thức $\\sin^2\\alpha + \\cos^2\\alpha = 1$. Lưu ý dấu của $\\cos(\\alpha)$ trong góc phần tư thứ II ($90^\\circ < \\alpha < 180^\\circ$).",
            solution: "Ta có: $\\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - (3/5)^2 = 1 - 9/25 = 16/25$.\nVì $90^\\circ < \\alpha < 180^\\circ$ (góc phần tư thứ II) nên $\\cos(\\alpha) < 0$. Do đó $\\cos(\\alpha) = -4/5$.\nTừ đó: $\\tan(\\alpha) = \\frac{\\sin(\\alpha)}{\\cos(\\alpha)} = \\frac{3/5}{-4/5} = -3/4$. Phương án đúng là B."
          },
          {
            id: "b1-ex3",
            question: "Cho góc lượng giác $\\alpha$ thỏa mãn $\\tan\\alpha = 2$. Tính giá trị của biểu thức $P = \\frac{\\sin\\alpha + 3\\cos\\alpha}{\\sin\\alpha - \\cos\\alpha}$.",
            options: ["A. $5$", "B. $-5$", "C. $3$", "D. $-3$"],
            answer: "A. $5$",
            hint: "Chia cả tử và mẫu của biểu thức $P$ cho $\\cos\\alpha$ để đưa về biểu thức chứa $\\tan\\alpha$.",
            solution: "Vì $\\tan\\alpha = 2$ nên $\\cos\\alpha \\ne 0$. Chia cả tử và mẫu cho $\\cos\\alpha$, ta được:\n$P = \\frac{\\frac{\\sin\\alpha}{\\cos\\alpha} + 3}{\\frac{\\sin\\alpha}{\\cos\\alpha} - 1} = \\frac{\\tan\\alpha + 3}{\\tan\\alpha - 1}$.\nThay $\\tan\\alpha = 2$ vào biểu thức: $P = \\frac{2 + 3}{2 - 1} = \\frac{5}{1} = 5$. Phương án đúng là A."
          }
        ]
      },
      {
        id: "bai-2",
        title: "Bài 2: Công thức lượng giác",
        focusPoints: [
          {
            title: "1. Công thức cộng",
            content: "Dùng để phân tích cos hoặc sin của một tổng/hiệu thành các tích lượng giác cơ bản:",
            formula: "\\cos(a \\pm b) = \\cos a \\cos b \\mp \\sin a \\sin b \\quad ; \\quad \\sin(a \\pm b) = \\sin a \\cos b \\pm \\cos a \\sin b \\quad ; \\quad \\tan(a \\pm b) = \\frac{\\tan a \\pm \\tan b}{1 \\mp \\tan a \\tan b}"
          },
          {
            title: "2. Công thức nhân đôi & Hạ bậc",
            content: "Giúp biến đổi các biểu thức chứa góc gấp đôi thành góc đơn:",
            formula: "\\sin(2a) = 2\\sin a\\cos a \\quad ; \\quad \\cos(2a) = \\cos^2a - \\sin^2a = 2\\cos^2a - 1 = 1 - 2\\sin^2a"
          },
          {
            title: "3. Công thức biến đổi tích thành tổng",
            content: "Biến đổi tích của hai hàm số sin, cos thành tổng của chúng để dễ thu gọn:",
            formula: "\\cos a \\cos b = \\frac{1}{2}[\\cos(a-b) + \\cos(a+b)] \\quad ; \\quad \\sin a \\sin b = \\frac{1}{2}[\\cos(a-b) - \\cos(a+b)] \\quad ; \\quad \\sin a \\cos b = \\frac{1}{2}[\\sin(a+b) + \\sin(a-b)]"
          },
          {
            title: "4. Công thức biến đổi tổng thành tích",
            content: "Biến đổi tổng/hiệu các hàm số lượng giác thành một tích:",
            formula: "\\cos u + \\cos v = 2\\cos\\frac{u+v}{2}\\cos\\frac{u-v}{2} \\quad ; \\quad \\cos u - \\cos v = -2\\sin\\frac{u+v}{2}\\sin\\frac{u-v}{2} \\quad ; \\quad \\sin u \\pm \\sin v = 2\\sin\\frac{u \\pm v}{2}\\cos\\frac{u \\mp v}{2}"
          }
        ],
        exercises: [
          {
            id: "b2-ex1",
            question: "Tính giá trị của biểu thức $A = \\cos(75^\\circ)\\cos(15^\\circ) - \\sin(75^\\circ)\\sin(15^\\circ)$ không dùng máy tính.",
            options: ["A. $1/2$", "B. $0$", "C. $\\sqrt{3}/2$", "D. $1$"],
            answer: "B. $0$",
            hint: "Nhận dạng công thức cộng của cosin: $\\cos(a)\\cos(b) - \\sin(a)\\sin(b) = \\cos(a + b)$.",
            solution: "Áp dụng công thức cộng: $A = \\cos(75^\\circ + 15^\\circ) = \\cos(90^\\circ)$. Ta biết $\\cos(90^\\circ) = 0$. Do đó $A = 0$. Phương án đúng là B."
          },
          {
            id: "b2-ex2",
            question: "Rút gọn biểu thức $B = 2\\sin x \\cos x + \\cos 2x$.",
            options: ["A. $\\sin 2x + \\cos 2x$", "B. $\\sin 2x - \\cos 2x$", "C. $\\cos x$", "D. $\\sqrt{2} \\sin(2x + \\pi/4)$"],
            answer: "D. $\\sqrt{2} \\sin(2x + \\pi/4)$",
            hint: "Sử dụng công thức nhân đôi $2\\sin x \\cos x = \\sin 2x$, sau đó áp dụng công thức phụ $\\sin A + \\cos A = \\sqrt{2} \\sin(A + \\pi/4)$.",
            solution: "Ta có $B = \\sin 2x + \\cos 2x$.\nTheo công thức biến đổi: $\\sin A + \\cos A = \\sqrt{2} \\sin(A + \\pi/4)$.\nDo đó $B = \\sqrt{2} \\sin(2x + \\pi/4)$. Phương án đúng là D."
          },
          {
            id: "b2-ex3",
            question: "Cho $\\sin a = 1/3$. Tính giá trị của $\\cos 2a$.",
            options: ["A. $7/9$", "B. $-7/9$", "C. $2/3$", "D. $-2/3$"],
            answer: "A. $7/9$",
            hint: "Áp dụng công thức nhân đôi cho cosin theo sin: $\\cos 2a = 1 - 2\\sin^2 a$.",
            solution: "Ta có công thức: $\\cos 2a = 1 - 2\\sin^2 a$.\nThay $\\sin a = 1/3$ vào công thức:\n$\\cos 2a = 1 - 2\\left(\\frac{1}{3}\\right)^2 = 1 - 2 \\cdot \\frac{1}{9} = 1 - \\frac{2}{9} = \\frac{7}{9}$. Phương án đúng là A."
          }
        ]
      },
      {
        id: "bai-3",
        title: "Bài 3: Hàm số lượng giác",
        focusPoints: [
          {
            title: "1. Hàm số y = sin(x) và y = cos(x)",
            content: "Cả hai hàm số đều tuần hoàn với chu kì $T = 2\\pi$, có tập xác định $D = \\mathbb{R}$ và tập giá trị $T = [-1; 1]$. Hàm số $y = \\sin x$ là hàm số lẻ (đối xứng qua gốc tọa độ), còn $y = \\cos x$ là hàm số chẵn (đối xứng qua trục tung).",
            formula: "\\sin(x + k2\\pi) = \\sin x \\quad ; \\quad \\cos(x + k2\\pi) = \\cos x"
          },
          {
            title: "2. Hàm số y = tan(x) và y = cot(x)",
            content: "Hàm số $y = \\tan x$ có tập xác định $D = \\mathbb{R} \\setminus \\{\\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\}$, tuần hoàn với chu kì $T = \\pi$. Hàm số $y = \\cot x$ có tập xác định $D = \\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$, tuần hoàn với chu kì $T = \\pi$. Cả hai đều là hàm số lẻ.",
            formula: "\\tan(x + k\\pi) = \\tan x \\quad ; \\quad \\cot(x + k\\pi) = \\cot x"
          }
        ],
        exercises: [
          {
            id: "b3-ex1",
            question: "Tìm tập xác định $D$ của hàm số $y = 1 / \\sin x$.",
            options: ["A. $D = \\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$", "B. $D = \\mathbb{R} \\setminus \\{\\pi/2 + k\\pi, k \\in \\mathbb{Z}\\}$", "C. $D = \\mathbb{R}$", "D. $D = [-1; 1]$"],
            answer: "A. $D = \\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$",
            hint: "Hàm số xác định khi và chỉ khi mẫu số khác 0, tức là $\\sin x \\ne 0$.",
            solution: "Điều kiện xác định: $\\sin x \\ne 0 \\Longleftrightarrow x \\ne k\\pi$ ($k \\in \\mathbb{Z}$).\nVậy tập xác định của hàm số là $D = \\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$. Phương án đúng là A."
          },
          {
            id: "b3-ex2",
            question: "Tìm chu kì tuần hoàn $T$ của hàm số $y = \\sin 2x$.",
            options: ["A. $T = 2\\pi$", "B. $T = \\pi$", "C. $T = \\pi/2$", "D. $T = 4\\pi$"],
            answer: "B. $T = \\pi$",
            hint: "Hàm số $y = \\sin(ax + b)$ tuần hoàn với chu kì $T = 2\\pi / |a|$.",
            solution: "Áp dụng công thức, chu kì tuần hoàn của hàm số $y = \\sin 2x$ là:\n$T = \\frac{2\\pi}{|2|} = \\pi$. Phương án đúng là B."
          },
          {
            id: "b3-ex3",
            question: "Trong các hàm số sau, hàm số nào là hàm số chẵn?",
            options: ["A. $y = \\sin x$", "B. $y = \\cos x$", "C. $y = \\tan x$", "D. $y = \\cot x$"],
            answer: "B. $y = \\cos x$",
            hint: "Hàm số chẵn thỏa mãn điều kiện $f(-x) = f(x)$ với mọi $x$ thuộc tập xác định.",
            solution: "Ta kiểm tra hàm số $y = \\cos x$:\nTập xác định $D = \\mathbb{R}$ đối xứng. Với mọi $x \\in \\mathbb{R}$, ta có $\\cos(-x) = \\cos x$.\nDo đó, $y = \\cos x$ là hàm số chẵn. Các hàm $\\sin, \\tan, \\cot$ đều là hàm số lẻ. Phương án đúng là B."
          }
        ]
      },
      {
        id: "bai-4",
        title: "Bài 4: Phương trình lượng giác cơ bản",
        focusPoints: [
          {
            title: "1. Phương trình sin(x) = m",
            content: "Phương trình vô nghiệm nếu $|m| > 1$. Nếu $|m| \\le 1$, tồn tại góc $\\alpha$ sao cho $\\sin\\alpha = m$, khi đó nghiệm là:",
            formula: "x = \\alpha + k2\\pi \\quad \\text{hoặc} \\quad x = \\pi - \\alpha + k2\\pi \\quad (k \\in \\mathbb{Z})"
          },
          {
            title: "2. Phương trình cos(x) = m",
            content: "Phương trình vô nghiệm nếu $|m| > 1$. Nếu $|m| \\le 1$, tồn tại góc $\\alpha$ sao cho $\\cos\\alpha = m$, khi đó nghiệm là:",
            formula: "x = \\pm \\alpha + k2\\pi \\quad (k \\in \\mathbb{Z})"
          },
          {
            title: "3. Phương trình tan(x) = m & cot(x) = m",
            content: "Luôn có nghiệm với mọi $m$ thực. Nếu $\\tan\\alpha = m$ thì $x = \\alpha + k\\pi$. Nếu $\\cot\\alpha = m$ thì $x = \\alpha + k\\pi$.",
            formula: "x = \\alpha + k\\pi \\quad (k \\in \\mathbb{Z})"
          }
        ],
        exercises: [
          {
            id: "b4-ex1",
            question: "Giải phương trình $\\cos 2x = -1/2$.",
            options: ["A. $x = \\pm \\pi/3 + k\\pi, k \\in \\mathbb{Z}$", "B. $x = \\pm \\pi/6 + k\\pi, k \\in \\mathbb{Z}$", "C. $x = \\pm 2\\pi/3 + k2\\pi, k \\in \\mathbb{Z}$", "D. $x = \\pm \\pi/3 + k2\\pi, k \\in \\mathbb{Z}$"],
            answer: "A. $x = \\pm \\pi/3 + k\\pi, k \\in \\mathbb{Z}$",
            hint: "Biết $\\cos(2\\pi/3) = -1/2$, thiết lập phương trình $2x = \\pm 2\\pi/3 + k2\\pi$ rồi chia cả hai vế cho 2.",
            solution: "Ta có: $\\cos(2x) = \\cos(2\\pi/3) \\Longleftrightarrow 2x = \\pm 2\\pi/3 + k2\\pi \\Longleftrightarrow x = \\pm \\pi/3 + k\\pi$ ($k \\in \\mathbb{Z}$). Phương án đúng là A."
          },
          {
            id: "b4-ex2",
            question: "Tìm nghiệm của phương trình $\\sin x = 1$.",
            options: ["A. $x = \\pi/2 + k2\\pi, k \\in \\mathbb{Z}$", "B. $x = k\\pi, k \\in \\mathbb{Z}$", "C. $x = \\pi/2 + k\\pi, k \\in \\mathbb{Z}$", "D. $x = -\\pi/2 + k2\\pi, k \\in \\mathbb{Z}$"],
            answer: "A. $x = \\pi/2 + k2\\pi, k \\in \\mathbb{Z}$",
            hint: "Đây là phương trình lượng giác đặc biệt, tương ứng với điểm cao nhất trên đường tròn lượng giác.",
            solution: "Ta biết $\\sin x = 1$ chỉ xảy ra tại điểm duy nhất trên đường tròn lượng giác có tọa độ $(0; 1)$, tức là $x = \\frac{\\pi}{2} + k2\\pi$ ($k \\in \\mathbb{Z}$). Phương án đúng là A."
          },
          {
            id: "b4-ex3",
            question: "Tìm số nghiệm của phương trình $\\sin x = 0$ trên đoạn $[0; 2\\pi]$.",
            options: ["A. $1$", "B. $2$", "C. $3$", "D. $4$"],
            answer: "C. $3$",
            hint: "Giải phương trình và liệt kê các giá trị nghiệm thuộc đoạn $[0; 2\\pi]$.",
            solution: "Phương trình $\\sin x = 0 \\Longleftrightarrow x = k\\pi$ ($k \\in \\mathbb{Z}$).\nĐể nghiệm thuộc đoạn $[0; 2\\pi]$:\n$0 \\le k\\pi \\le 2\\pi \\Longleftrightarrow 0 \\le k \\le 2$.\nVì $k \\in \\mathbb{Z}$ nên $k \\in \\{0; 1; 2\\}$, tương ứng với các nghiệm $x = 0$, $x = \\pi$, $x = 2\\pi$.\nVậy phương trình có đúng $3$ nghiệm trên đoạn đã cho. Phương án đúng là C."
          }
        ]
      }
    ]
  },
  {
    id: "chuong-2",
    title: "Chương II: Dãy số. Cấp số cộng và Cấp số nhân",
    description: "Nghiên cứu về quy luật của các dãy số đặc biệt, cách tìm số hạng tổng quát, tổng n số hạng đầu của cấp số cộng và cấp số nhân.",
    lessons: [
      {
        id: "bai-5",
        title: "Bài 5: Dãy số",
        focusPoints: [
          {
            title: "1. Khái niệm dãy số",
            content: "Dãy số là một hàm số $u(n)$ xác định trên tập các số nguyên dương $\\mathbb{N}^*$. Ta kí hiệu số hạng thứ $n$ của dãy số là $u_n$.",
            formula: "(u_n): u_1, u_2, u_3, ..., u_n, ..."
          },
          {
            title: "2. Dãy số tăng, dãy số giảm",
            content: "Dãy số $(u_n)$ được gọi là tăng nếu $u_{n+1} > u_n$ với mọi $n \\in \\mathbb{N}^*$. Ngược lại, dãy số được gọi là giảm nếu $u_{n+1} < u_n$ với mọi $n \\in \\mathbb{N}^*$.",
            formula: "u_{n+1} - u_n > 0 \\quad (\\text{Dãy tăng}) \\quad ; \\quad u_{n+1} - u_n < 0 \\quad (\\text{Dãy giảm})"
          },
          {
            title: "3. Dãy số bị chặn",
            content: "Dãy số $(u_n)$ bị chặn trên nếu tồn tại số $M$ sao cho $u_n \\le M$ với mọi $n$. Bị chặn dưới nếu tồn tại $m$ sao cho $u_n \\ge m$ với mọi $n$. Bị chặn nếu nó vừa bị chặn trên vừa bị chặn dưới.",
            formula: "m \\le u_n \\le M \\quad \\forall n \\in \\mathbb{N}^* "
          }
        ],
        exercises: [
          {
            id: "b5-ex1",
            question: "Cho dãy số $u_n = 2n - 1$. Tìm số hạng thứ 5 ($u_5$) của dãy số này.",
            options: ["A. $5$", "B. $7$", "C. $9$", "D. $11$"],
            answer: "C. $9$",
            hint: "Thay trực tiếp $n = 5$ vào công thức số hạng tổng quát $u_n$.",
            solution: "Ta có: $u_5 = 2 \\cdot 5 - 1 = 10 - 1 = 9$. Phương án đúng là C."
          },
          {
            id: "b5-ex2",
            question: "Cho dãy số $(u_n)$ có số hạng tổng quát $u_n = \\frac{n}{n+1}$. Số hạng thứ 10 ($u_{10}$) bằng bao nhiêu?",
            options: ["A. $10/11$", "B. $9/10$", "C. $11/12$", "D. $1/2$"],
            answer: "A. $10/11$",
            hint: "Thay $n = 10$ vào biểu thức của số hạng tổng quát $u_n$.",
            solution: "Ta thay trực tiếp $n = 10$ vào công thức: $u_{10} = \\frac{10}{10+1} = \\frac{10}{11}$. Phương án đúng là A."
          },
          {
            id: "b5-ex3",
            question: "Dãy số nào sau đây là dãy số tăng?",
            options: ["A. $u_n = 1/n$", "B. $u_n = 3n + 2$", "C. $u_n = (-1)^n$", "D. $u_n = 5 - 2n$"],
            answer: "B. $u_n = 3n + 2$",
            hint: "Xét hiệu $u_{n+1} - u_n$ hoặc suy luận về quy luật giá trị khi $n$ tăng dần.",
            solution: "Xét dãy $u_n = 3n + 2$:\n$u_{n+1} - u_n = [3(n+1) + 2] - (3n+2) = 3n + 5 - 3n - 2 = 3 > 0$ với mọi $n \\in \\mathbb{N}^*$.\nVì hiệu luôn dương nên dãy số là dãy tăng. Phương án đúng là B."
          }
        ]
      },
      {
        id: "bai-6",
        title: "Bài 6: Cấp số cộng",
        focusPoints: [
          {
            title: "1. Định nghĩa",
            content: "Cấp số cộng là một dãy số trong đó, kể từ số hạng thứ hai, mỗi số hạng đều bằng số hạng đứng ngay trước nó cộng với một số không đổi $d$ gọi là công sai.",
            formula: "u_n = u_{n-1} + d \\quad \\forall n \\ge 2"
          },
          {
            title: "2. Số hạng tổng quát",
            content: "Số hạng tổng quát $u_n$ được xác định từ số hạng đầu $u_1$ và công sai $d$ theo biểu thức:",
            formula: "u_n = u_1 + (n-1)d"
          },
          {
            title: "3. Tổng n số hạng đầu tiên (Sn)",
            content: "Tổng $n$ số hạng đầu tiên của một cấp số cộng được xác định bởi công thức:",
            formula: "S_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n[2u_1 + (n-1)d]}{2}"
          }
        ],
        exercises: [
          {
            id: "b6-ex1",
            question: "Cho cấp số cộng có số hạng đầu $u_1 = 3$ và công sai $d = 4$. Tìm số hạng thứ 10 ($u_{10}$).",
            options: ["A. $39$", "B. $43$", "C. $37$", "D. $35$"],
            answer: "A. $39$",
            hint: "Áp dụng công thức số hạng tổng quát $u_n = u_1 + (n - 1)d$ với $n = 10$.",
            solution: "Ta có: $u_{10} = u_1 + (10 - 1) \\cdot d = 3 + 9 \\cdot 4 = 3 + 36 = 39$. Phương án đúng là A."
          },
          {
            id: "b6-ex2",
            question: "Tính tổng 50 số hạng đầu tiên của cấp số cộng ở câu trên ($u_1 = 3, d = 4$).",
            options: ["A. $5050$", "B. $5150$", "C. $4950$", "D. $5000$"],
            answer: "B. $5150$",
            hint: "Áp dụng công thức $S_n = \\frac{n[2u_1 + (n - 1)d]}{2}$ với $n = 50$.",
            solution: "Ta có: $S_{50} = \\frac{50 \\cdot [2 \\cdot 3 + (50 - 1) \\cdot 4]}{2} = 25 \\cdot [6 + 49 \\cdot 4] = 25 \\cdot [6 + 196] = 25 \\cdot 202 = 5150$. Phương án đúng là B."
          },
          {
            id: "b6-ex3",
            question: "Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = -2$ và công sai $d = 3$. Số hạng thứ mấy bằng $25$?",
            options: ["A. Thứ 8", "B. Thứ 9", "C. Thứ 10", "D. Thứ 11$"],
            answer: "C. Thứ 10",
            hint: "Thiết lập phương trình $u_n = 25$ để tìm $n$.",
            solution: "Ta có: $u_n = u_1 + (n - 1)d \\Longleftrightarrow 25 = -2 + (n - 1) \\cdot 3$.\n$\\Longleftrightarrow 27 = 3(n - 1) \\Longleftrightarrow n - 1 = 9 \\Longleftrightarrow n = 10$.\nVậy $25$ là số hạng thứ 10 của dãy. Phương án đúng là C."
          }
        ]
      },
      {
        id: "bai-7",
        title: "Bài 7: Cấp số nhân",
        focusPoints: [
          {
            title: "1. Định nghĩa",
            content: "Cấp số nhân là một dãy số trong đó, kể từ số hạng thứ hai, mỗi số hạng đều bằng tích của số hạng đứng ngay trước nó với một số không đổi $q$ gọi là công bội.",
            formula: "u_n = u_{n-1} \\cdot q \\quad \\forall n \\ge 2"
          },
          {
            title: "2. Số hạng tổng quát",
            content: "Số hạng tổng quát $u_n$ của cấp số nhân được biểu diễn qua số hạng đầu $u_1$ và công bội $q$:",
            formula: "u_n = u_1 \\cdot q^{n-1}"
          },
          {
            title: "3. Tổng n số hạng đầu tiên (Sn)",
            content: "Tổng của $n$ số hạng đầu tiên với công bội $q$ khác 1 được xác định bởi:",
            formula: "S_n = u_1 \\cdot \\frac{1 - q^n}{1 - q}"
          }
        ],
        exercises: [
          {
            id: "b7-ex1",
            question: "Cho cấp số nhân có số hạng đầu $u_1 = 2$ và công bội $q = 3$. Tính số hạng thứ 4 ($u_4$).",
            options: ["A. $18$", "B. $54$", "C. $162$", "D. $24$"],
            answer: "B. $54$",
            hint: "Áp dụng công thức số hạng tổng quát $u_n = u_1 \\cdot q^{n - 1}$ với $n = 4$.",
            solution: "Ta có: $u_4 = u_1 \\cdot q^3 = 2 \\cdot 3^3 = 2 \\cdot 27 = 54$. Phương án đúng là B."
          },
          {
            id: "b7-ex2",
            question: "Cho cấp số nhân $(u_n)$ có $u_1 = 3$ và $u_2 = 6$. Tìm công bội $q$.",
            options: ["A. $2$", "B. $3$", "C. $1/2$", "D. $4$"],
            answer: "A. $2$",
            hint: "Theo định nghĩa cấp số nhân, ta có $q = u_2 / u_1$.",
            solution: "Công bội của cấp số nhân là: $q = \\frac{u_2}{u_1} = \\frac{6}{3} = 2$. Phương án đúng là A."
          },
          {
            id: "b7-ex3",
            question: "Tính tổng $S_5$ của cấp số nhân có $u_1 = 1$, công bội $q = 2$.",
            options: ["A. $31$", "B. $15$", "C. $63$", "D. $32$"],
            answer: "A. $31$",
            hint: "Áp dụng công thức tổng của cấp số nhân $S_n = u_1 \\cdot \\frac{1-q^n}{1-q}$ với $n = 5$.",
            solution: "Ta có: $S_5 = 1 \\cdot \\frac{1 - 2^5}{1 - 2} = \\frac{1 - 32}{-1} = 31$. Phương án đúng là A."
          }
        ]
      }
    ]
  },
  {
    id: "chuong-3",
    title: "Chương III: Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm",
    description: "Tìm hiểu cách ghép nhóm mẫu số liệu thô và các chỉ số thống kê quan trọng như số trung bình, trung vị, tứ phân vị và mốt.",
    lessons: [
      {
        id: "bai-8",
        title: "Bài 8: Mẫu số liệu ghép nhóm",
        focusPoints: [
          {
            title: "1. Khái niệm mẫu số liệu ghép nhóm",
            content: "Mẫu số liệu ghép nhóm là mẫu số liệu được trình bày dưới dạng một bảng tần số ghép nhóm. Mỗi nhóm số liệu được cho dưới dạng một khoảng nửa khoảng $[a; b)$, trong đó $a$ là đầu mút trái, $b$ là đầu mút phải.",
            formula: "\\text{Giá trị đại diện } x_i = \\frac{a + b}{2}"
          }
        ],
        exercises: [
          {
            id: "b8-ex1",
            question: "Cho nhóm $[10; 20)$. Hãy tìm giá trị đại diện của nhóm này.",
            options: ["A. $10$", "B. $20$", "C. $15$", "D. $12$"],
            answer: "C. $15$",
            hint: "Giá trị đại diện bằng trung bình cộng hai đầu mút của nhóm.",
            solution: "Ta có giá trị đại diện $x = \\frac{10 + 20}{2} = 15$. Phương án đúng là C."
          },
          {
            id: "b8-ex2",
            question: "Cho mẫu số liệu ghép nhóm gồm hai nhóm: $[0; 10)$ với tần số $5$, và $[10; 20)$ với tần số $15$. Cỡ mẫu $n$ bằng bao nhiêu?",
            options: ["A. $10$", "B. $20$", "C. $15$", "D. $25$"],
            answer: "B. $20$",
            hint: "Cỡ mẫu là tổng tất cả các tần số trong mẫu số liệu ghép nhóm.",
            solution: "Ta có cỡ mẫu $n = 5 + 15 = 20$. Phương án đúng là B."
          },
          {
            id: "b8-ex3",
            question: "Khoảng biến thiên (độ rộng) của một nhóm $[a; b)$ được xác định bằng công thức nào?",
            options: ["A. $b - a$", "B. $a + b$", "C. $(a+b)/2$", "D. $b \\cdot a$"],
            answer: "A. $b - a$",
            hint: "Độ rộng nhóm bằng giá trị mút phải trừ đi giá trị mút trái.",
            solution: "Khoảng biến thiên của nhóm $[a; b)$ là $h = b - a$. Phương án đúng là A."
          }
        ]
      },
      {
        id: "bai-9",
        title: "Bài 9: Các số đặc trưng đo xu thế trung tâm",
        focusPoints: [
          {
            title: "1. Số trung bình (Mean)",
            content: "Số trung bình của mẫu số liệu ghép nhóm được tính bằng tổng tích tần số và giá trị đại diện chia cho cỡ mẫu $n$:",
            formula: "\\bar{x} = \\frac{m_1 x_1 + m_2 x_2 + ... + m_k x_k}{n}"
          },
          {
            title: "2. Trung vị (Median)",
            content: "Trung vị chia mẫu số liệu thành hai phần bằng nhau. Công thức xác định trung vị $M_e$ nằm trong nhóm $[a_p; a_{p+1})$ chứa trung vị là:",
            formula: "M_e = a_p + \\frac{\\frac{n}{2} - (m_1 + m_2 + ... + m_{p-1})}{m_p} \\cdot (a_{p+1} - a_p)"
          },
          {
            title: "3. Mốt (Mode)",
            content: "Mốt $M_o$ là giá trị có tần số xuất hiện nhiều nhất. Với nhóm chứa mốt là $[a_j; a_{j+1})$, công thức tính là:",
            formula: "M_o = a_j + \\frac{m_j - m_{j-1}}{(m_j - m_{j-1}) + (m_j - m_{j+1})} \\cdot (a_{j+1} - a_j)"
          }
        ],
        exercises: [
          {
            id: "b9-ex1",
            question: "Công thức tìm số trung vị của mẫu số liệu ghép nhóm cần xác định những đại lượng nào?",
            options: ["A. Đầu mút trái, cỡ mẫu, tần số tích lũy, tần số nhóm chứa trung vị, độ rộng nhóm.", "B. Chỉ cần giá trị đại diện.", "C. Tần số của nhóm lớn nhất.", "D. Đầu mút phải và tổng số nhóm."],
            answer: "A. Đầu mút trái, cỡ mẫu, tần số tích lũy, tần số nhóm chứa trung vị, độ rộng nhóm.",
            hint: "Hãy xem lại các kí hiệu trong công thức tính trung vị $M_e$.",
            solution: "Công thức trung vị $M_e$ chứa đầu mút trái $a_p$, cỡ mẫu $n$, tần số nhóm chứa trung vị $m_p$, tổng tần số của các nhóm trước đó, và độ rộng nhóm $h$. Vậy phương án đúng là A."
          },
          {
            id: "b9-ex2",
            question: "Một mẫu số liệu ghép nhóm có tổng tần số $n = 40$. Nhóm thứ nhất $[0; 10)$ có tần số $12$, nhóm thứ hai $[10; 20)$ có tần số $18$. Nhóm nào chứa trung vị?",
            options: ["A. $[0; 10)$", "B. $[10; 20)$", "C. $[20; 30)$", "D. Không xác định"],
            answer: "B. $[10; 20)$",
            hint: "Xác định vị trí $\\frac{n}{2}$ và tìm nhóm có tần số tích lũy vượt qua giá trị này lần đầu tiên.",
            solution: "Ta có $\\frac{n}{2} = 20$.\nTần số tích lũy nhóm $[0; 10)$ là $12 < 20$.\nTần số tích lũy nhóm $[10; 20)$ là $12 + 18 = 30 \\ge 20$.\nDo đó nhóm $[10; 20)$ chính là nhóm chứa trung vị. Phương án đúng là B."
          },
          {
            id: "b9-ex3",
            question: "Số đặc trưng nào thể hiện xu thế trung tâm có tần số lớn nhất trong mẫu số liệu ghép nhóm?",
            options: ["A. Số trung bình", "B. Trung vị", "C. Tứ phân vị", "D. Mốt"],
            answer: "D. Mốt",
            hint: "Khái niệm mốt liên quan tới tần số xuất hiện cao nhất.",
            solution: "Mốt của mẫu số liệu ghép nhóm là trị số đặc trưng đo giá trị tập trung quanh nhóm có tần số lớn nhất. Phương án đúng là D."
          }
        ]
      }
    ]
  },
  {
    id: "chuong-4",
    title: "Chương IV: Quan hệ song song trong không gian",
    description: "Tìm hiểu các tiên đề hình học không gian, vị trí tương đối giữa đường thẳng - mặt phẳng và các định lý song song.",
    lessons: [
      {
        id: "bai-10",
        title: "Bài 10: Đường thẳng và mặt phẳng trong không gian",
        focusPoints: [
          {
            title: "1. Điểm thuộc mặt phẳng",
            content: "Mặt phẳng là một đối tượng hình học không có bề dày và kéo dài vô tận. Kí hiệu mặt phẳng là $(P)$ hoặc $(\\alpha)$. Điểm $A$ thuộc $(P)$ kí hiệu $A \\in (P)$. Điểm $B$ không thuộc $(P)$ kí hiệu $B \\notin (P)$.",
            formula: "A \\in (P) \\quad ; \\quad B \\notin (P)"
          },
          {
            title: "2. Các cách xác định mặt phẳng",
            content: "Một mặt phẳng được xác định duy nhất khi:\n- Qua ba điểm không thẳng hàng.\n- Qua một đường thẳng và một điểm không thuộc đường thẳng đó.\n- Qua hai đường thẳng cắt nhau.\n- Qua hai đường thẳng song song."
          }
        ],
        exercises: [
          {
            id: "b10-ex1",
            question: "Có bao nhiêu mặt phẳng đi qua 3 điểm thẳng hàng cho trước?",
            options: ["A. $1$", "B. $2$", "C. $0$", "D. Vô số"],
            answer: "D. Vô số",
            hint: "Hãy tưởng tượng các trang sách quay quanh gáy sách (đường thẳng đi qua 3 điểm thẳng hàng).",
            solution: "Qua 3 điểm thẳng hàng, ta vẽ được một đường thẳng đi qua chúng. Có vô số mặt phẳng chứa đường thẳng đó (như các trang sách). Do đó có vô số mặt phẳng. Phương án đúng là D."
          },
          {
            id: "b10-ex2",
            question: "Ba điểm phân biệt không thẳng hàng xác định được bao nhiêu mặt phẳng?",
            options: ["A. $1$", "B. $2$", "C. $3$", "D. Vô số"],
            answer: "A. $1$",
            hint: "Xem lại tiên đề xác định mặt phẳng cơ bản đầu tiên trong hình học không gian.",
            solution: "Theo tiên đề thừa nhận: Qua ba điểm không thẳng hàng, có một và chỉ một mặt phẳng xác định. Phương án đúng là A."
          },
          {
            id: "b10-ex3",
            question: "Cho hình chóp $S.ABCD$. Giao tuyến của hai mặt phẳng $(SAB)$ và $(SAD)$ là đường thẳng nào?",
            options: ["A. $AB$", "B. $AD$", "C. $SA$", "D. $SB$"],
            answer: "C. $SA$",
            hint: "Tìm hai điểm chung phân biệt của hai mặt phẳng.",
            solution: "Ta thấy cả hai mặt phẳng $(SAB)$ và $(SAD)$ đều đi qua hai điểm chung là điểm $S$ và điểm $A$.\nDo đó giao tuyến của hai mặt phẳng này chính là đường thẳng $SA$. Phương án đúng là C."
          }
        ]
      },
      {
        id: "bai-11",
        title: "Bài 11: Hai đường thẳng song song",
        focusPoints: [
          {
            title: "1. Vị trí tương đối của hai đường thẳng",
            content: "Trong không gian, hai đường thẳng $a$ và $b$ có thể xảy ra các trường hợp sau:\n- Đồng phẳng: Cắt nhau (có 1 điểm chung), Song song (cùng thuộc 1 mặt phẳng và không có điểm chung), Trùng nhau.\n- Không đồng phẳng: Chéo nhau (không cùng thuộc bất kì mặt phẳng nào)."
          },
          {
            title: "2. Tính chất hai đường thẳng song song",
            content: "Trong không gian, qua một điểm nằm ngoài đường thẳng cho trước, có một và chỉ một đường thẳng song song với đường thẳng đã cho. Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau.",
            formula: "a \\parallel c \\quad \\& \\quad b \\parallel c \\implies a \\parallel b \\quad (a \\ne b)"
          }
        ],
        exercises: [
          {
            id: "b11-ex1",
            question: "Trong không gian, phát biểu nào sau đây đúng về hai đường thẳng chéo nhau?",
            options: ["A. Chúng cùng nằm trên một mặt phẳng và không cắt nhau.", "B. Chúng không cùng nằm trên bất kì một mặt phẳng nào.", "C. Chúng cắt nhau tại vô số điểm.", "D. Chúng song song với nhau."],
            answer: "B. Chúng không cùng nằm trên bất kì một mặt phẳng nào.",
            hint: "Hai đường thẳng chéo nhau là định nghĩa cơ bản của hình học không phẳng.",
            solution: "Định nghĩa: Hai đường thẳng được gọi là chéo nhau nếu chúng không đồng phẳng, tức là không cùng nằm trên bất kì một mặt phẳng nào. Phương án đúng là B."
          },
          {
            id: "b11-ex2",
            question: "Trong không gian, hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì:",
            options: ["A. Song song với nhau", "B. Chéo nhau", "C. Cắt nhau", "D. Trùng nhau"],
            answer: "A. Song song với nhau",
            hint: "Đây là tính chất bắc cầu của quan hệ song song trong không gian.",
            solution: "Theo tính chất cơ bản: Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau. Phương án đúng là A."
          },
          {
            id: "b11-ex3",
            question: "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$ là:",
            options: ["A. Đường thẳng qua $S$ và song song với $AD$", "B. Đường thẳng qua $S$ và song song với $AB$", "C. Đường thẳng $SA$", "D. Đường thẳng $SD$"],
            answer: "B. Đường thẳng qua $S$ và song song với $AB$",
            hint: "Hai mặt phẳng lần lượt chứa hai đường thẳng song song $AB$ và $CD$, giao tuyến của chúng (nếu có) sẽ song song với hai đường thẳng đó.",
            solution: "Ta có $S$ là điểm chung của $(SAB)$ và $(SCD)$.\nMặt khác, $AB \\subset (SAB)$, $CD \\subset (SCD)$ và $AB \\parallel CD$.\nDo đó giao tuyến của chúng là đường thẳng qua $S$ và song song với $AB$ (và $CD$). Phương án đúng là B."
          }
        ]
      },
      {
        id: "bai-12",
        title: "Bài 12: Đường thẳng và mặt phẳng song song",
        focusPoints: [
          {
            title: "1. Định nghĩa",
            content: "Một đường thẳng $d$ và một mặt phẳng $(\\alpha)$ được gọi là song song với nhau nếu chúng không có điểm chung nào.",
            formula: "d \\parallel (\\alpha) \\iff d \\cap (\\alpha) = \\varnothing"
          },
          {
            title: "2. Điều kiện để đường thẳng song song mặt phẳng",
            content: "Nếu đường thẳng $d$ không nằm trong mặt phẳng $(\\alpha)$ và $d$ song song với một đường thẳng $d'$ nằm trong $(\\alpha)$ thì $d$ song song với $(\\alpha)$.",
            formula: "d \\notin (\\alpha) \\quad \\& \\quad d \\parallel d' \\quad \\& \\quad d' \\subset (\\alpha) \\implies d \\parallel (\\alpha)"
          }
        ],
        exercises: [
          {
            id: "b12-ex1",
            question: "Cho đường thẳng $d$ không thuộc mặt phẳng $(P)$. Nếu $d$ song song với đường thẳng $a$ thuộc mặt phẳng $(P)$ thì:",
            options: ["A. $d$ cắt $(P)$", "B. $d$ nằm trong $(P)$", "C. $d$ song song với $(P)$", "D. $d$ vuông góc với $(P)$"],
            answer: "C. $d$ song song với $(P)$",
            hint: "Áp dụng định lý điều kiện để đường thẳng song song với mặt phẳng.",
            solution: "Theo định lý: Nếu $d$ không thuộc $(P)$ và song song với một đường thẳng thuộc $(P)$ thì $d$ song song với $(P)$. Phương án đúng là C."
          },
          {
            id: "b12-ex2",
            question: "Nếu đường thẳng $d$ song song với mặt phẳng $(P)$ thì $d$ có bao nhiêu điểm chung với $(P)$?",
            options: ["A. $0$ điểm chung", "B. $1$ điểm chung", "C. $2$ điểm chung", "D. Vô số điểm chung"],
            answer: "A. $0$ điểm chung",
            hint: "Nhớ lại định nghĩa đường thẳng song song với mặt phẳng.",
            solution: "Theo định nghĩa, đường thẳng và mặt phẳng song song với nhau khi chúng không có điểm chung nào, tức là số điểm chung bằng $0$. Phương án đúng là A."
          },
          {
            id: "b12-ex3",
            question: "Cho đường thẳng $a$ song song với mặt phẳng $(P)$. Khẳng định nào sau đây là SAI?",
            options: ["A. $a$ không có điểm chung với $(P)$", "B. Có ít nhất một đường thẳng thuộc $(P)$ song song với $a$", "C. Mọi đường thẳng nằm trong $(P)$ đều song song với $a$", "D. Có vô số đường thẳng nằm trong $(P)$ chéo với $a$"],
            answer: "C. Mọi đường thẳng nằm trong $(P)$ đều song song với $a$",
            hint: "Hãy suy nghĩ về các đường thẳng nằm trong $(P)$ nhưng chéo với đường thẳng $a$.",
            solution: "Nếu $a \\parallel (P)$, thì $a$ chỉ song song với các đường thẳng nằm trong $(P)$ có cùng phương với $a$. Các đường thẳng khác nằm trong $(P)$ sẽ chéo với $a$ chứ không song song. Vì vậy phát biểu C là sai. Phương án đúng là C."
          }
        ]
      }
    ]
  },
  {
    id: "chuong-5",
    title: "Chương V: Giới hạn. Hàm số liên tục",
    description: "Tiếp cận thế giới giải tích thông qua giới hạn của dãy số, giới hạn hàm số và khảo sát tính liên tục của các hàm số.",
    lessons: [
      {
        id: "bai-15",
        title: "Bài 15: Giới hạn của dãy số",
        focusPoints: [
          {
            title: "1. Giới hạn hữu hạn",
            content: "Dãy số $(u_n)$ có giới hạn là 0 (kí hiệu $\\lim u_n = 0$) khi $n$ dần tới dương vô cực nếu khoảng cách $|u_n|$ có thể nhỏ hơn một số dương bé tùy ý kể từ một số hạng nào đó trở đi. Tương tự, $\\lim u_n = L$ khi $\\lim(u_n - L) = 0$.",
            formula: "\\lim_{n \\to +\\infty} u_n = L \\iff \\lim_{n \\to +\\infty} (u_n - L) = 0"
          },
          {
            title: "2. Giới hạn đặc biệt",
            content: "Một số giới hạn cơ bản cần nhớ để tính toán nhanh:",
            formula: "\\lim \\frac{1}{n^k} = 0 \\quad (k > 0) \\quad ; \\quad \\lim q^n = 0 \\quad (|q| < 1) \\quad ; \\quad \\lim C = C"
          },
          {
            title: "3. Tổng cấp số nhân lùi vô hạn",
            content: "Nếu cấp số nhân vô hạn có công bội $q$ thỏa mãn $|q| < 1$, thì tổng của nó được tính theo công thức:",
            formula: "S = u_1 + u_1 q + u_1 q^2 + ... = \\frac{u_1}{1 - q}"
          }
        ],
        exercises: [
          {
            id: "b15-ex1",
            question: "Tính giới hạn của dãy số $u_n = \\frac{2n + 1}{n - 2}$.",
            options: ["A. $1$", "B. $2$", "C. $-1/2$", "D. $0$"],
            answer: "B. $2$",
            hint: "Chia cả tử và mẫu cho lũy thừa cao nhất của $n$ (ở đây là $n$).",
            solution: "Ta chia tử và mẫu cho $n$:\n$u_n = \\frac{2 + 1/n}{1 - 2/n}$.\nKhi $n \\to +\\infty$, ta có $\\lim(1/n) = 0$ và $\\lim(2/n) = 0$.\nDo đó: $\\lim u_n = \\frac{2 + 0}{1 - 0} = 2$. Phương án đúng là B."
          },
          {
            id: "b15-ex2",
            question: "Tính tổng $S$ của cấp số nhân lùi vô hạn có số hạng đầu $u_1 = 1$ và công bội $q = 1/2$.",
            options: ["A. $2$", "B. $1.5$", "C. $3$", "D. Vô cực"],
            answer: "A. $2$",
            hint: "Áp dụng công thức $S = \\frac{u_1}{1 - q}$.",
            solution: "Ta có: $S = \\frac{1}{1 - 1/2} = \\frac{1}{1/2} = 2$. Phương án đúng là A."
          },
          {
            id: "b15-ex3",
            question: "Tìm giới hạn $L = \\lim \\frac{3n^2 + n - 5}{n^2 + 2}$.",
            options: ["A. $3$", "B. $1/2$", "C. $-5/2$", "D. $0$"],
            answer: "A. $3$",
            hint: "Chia cả tử và mẫu của dãy số cho $n^2$ rồi lấy giới hạn.",
            solution: "Chia cả tử và mẫu cho $n^2$:\n$\\lim \\frac{3 + 1/n - 5/n^2}{1 + 2/n^2} = \\frac{3 + 0 - 0}{1 + 0} = 3$. Phương án đúng là A."
          }
        ]
      },
      {
        id: "bai-16",
        title: "Bài 16: Giới hạn của hàm số",
        focusPoints: [
          {
            title: "1. Giới hạn hữu hạn tại một điểm",
            content: "Hàm số $y = f(x)$ có giới hạn là $L$ khi $x$ dần tới $x_0$ nếu với mọi dãy số $(x_n)$ tiến tới $x_0$, ta luôn có dãy $(f(x_n))$ tiến tới $L$.",
            formula: "\\lim_{x \\to x_0} f(x) = L"
          },
          {
            title: "2. Định lý về giới hạn hữu hạn",
            content: "Nếu $\\lim f(x) = L$ và $\\lim g(x) = M$ thì các phép toán cộng, trừ, nhân, chia đều thỏa mãn giới hạn tương ứng:",
            formula: "\\lim [f(x) \\pm g(x)] = L \\pm M \\quad ; \\quad \\lim [f(x) \\cdot g(x)] = L \\cdot M \\quad ; \\quad \\lim \\frac{f(x)}{g(x)} = \\frac{L}{M} \\quad (M \\ne 0)"
          }
        ],
        exercises: [
          {
            id: "b16-ex1",
            question: "Tính giới hạn $L = \\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.",
            options: ["A. $0$", "B. $3$", "C. $6$", "D. Không tồn tại"],
            answer: "C. $6$",
            hint: "Dùng hằng đẳng thức $x^2 - 9 = (x - 3)(x + 3)$, rút gọn tử và mẫu trước khi thế số $x = 3$.",
            solution: "Biến đổi: $\\frac{x^2 - 9}{x - 3} = \\frac{(x - 3)(x + 3)}{x - 3} = x + 3$ (với $x \\ne 3$).\nKhi đó, $\\lim_{x \\to 3} (x + 3) = 3 + 3 = 6$. Phương án đúng là C."
          },
          {
            id: "b16-ex2",
            question: "Tính giới hạn $I = \\lim_{x \\to 1} (3x^2 - 2x + 1)$.",
            options: ["A. $1$", "B. $2$", "C. $3$", "D. $0$"],
            answer: "B. $2$",
            hint: "Đây là hàm đa thức liên tục, có thể tìm giới hạn bằng cách thế trực tiếp $x = 1$.",
            solution: "Thế trực tiếp $x = 1$ vào hàm số:\n$I = 3(1)^2 - 2(1) + 1 = 3 - 2 + 1 = 2$. Phương án đúng là B."
          },
          {
            id: "b16-ex3",
            question: "Tính giới hạn $J = \\lim_{x \\to 0} \\frac{\\sin x}{x}$.",
            options: ["A. $0$", "B. $1$", "C. $\\pi$", "D. Vô cực"],
            answer: "B. $1$",
            hint: "Đây là giới hạn lượng giác cơ bản vô cùng quan trọng trong giải tích.",
            solution: "Theo định lý giới hạn lượng giác cơ bản: $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$. Phương án đúng là B."
          }
        ]
      },
      {
        id: "bai-17",
        title: "Bài 17: Hàm số liên tục",
        focusPoints: [
          {
            title: "1. Hàm số liên tục tại một điểm",
            content: "Hàm số $y = f(x)$ được gọi là liên tục tại điểm $x_0$ nếu hàm số xác định tại $x_0$, tồn tại giới hạn khi $x \\to x_0$ và giới hạn đó bằng $f(x_0)$.",
            formula: "\\lim_{x \\to x_0} f(x) = f(x_0)"
          },
          {
            title: "2. Định lý giá trị trung gian",
            content: "Nếu hàm số $y = f(x)$ liên tục trên đoạn $[a; b]$ và $f(a) \\cdot f(b) < 0$ thì tồn tại ít nhất một điểm $c \\in (a; b)$ sao cho $f(c) = 0$ (tức là phương trình $f(x) = 0$ có ít nhất một nghiệm trong khoảng $(a; b)$).",
            formula: "f(a) \\cdot f(b) < 0 \\implies \\exists c \\in (a; b) \\quad \\text{sao cho} \\quad f(c) = 0"
          }
        ],
        exercises: [
          {
            id: "b17-ex1",
            question: "Hàm số $f(x) = x^3 + x - 1$ có ít nhất một nghiệm trong khoảng nào sau đây?",
            options: ["A. $(0; 1)$", "B. $(1; 2)$", "C. $(-1; 0)$", "D. $(2; 3)$"],
            answer: "A. $(0; 1)$",
            hint: "Tính giá trị $f(0)$ và $f(1)$ rồi nhân chúng lại xem khoảng nào có tích nhỏ hơn 0.",
            solution: "Hàm số $f(x)$ là hàm đa thức nên liên tục trên $\\mathbb{R}$.\n- Ta có $f(0) = 0^3 + 0 - 1 = -1 < 0$.\n- Ta có $f(1) = 1^3 + 1 - 1 = 1 > 0$.\nVì $f(0) \\cdot f(1) = -1 < 0$, theo định lý giá trị trung gian, hàm số có ít nhất một nghiệm trong khoảng $(0; 1)$. Phương án đúng là A."
          },
          {
            id: "b17-ex2",
            question: "Hàm số nào sau đây liên tục trên toàn bộ tập số thực $\\mathbb{R}$?",
            options: ["A. $y = 1/x$", "B. $y = x^2 + 2x + 1$", "C. $y = \\tan x$", "D. $y = \\sqrt{x}$"],
            answer: "B. $y = x^2 + 2x + 1$",
            hint: "Các hàm đa thức luôn liên tục trên toàn bộ $\\mathbb{R}$, trong khi các hàm chứa căn thức, phân thức hay hàm lượng giác có thể có điểm gián đoạn.",
            solution: "$y = x^2 + 2x + 1$ là hàm đa thức bậc hai nên có tập xác định $D = \\mathbb{R}$ và liên tục trên toàn bộ $\\mathbb{R}$.\nCác hàm khác đều có điều kiện xác định riêng (mẫu khác 0, biểu thức trong căn không âm, v.v.) nên không liên tục trên toàn bộ $\\mathbb{R}$. Phương án đúng là B."
          },
          {
            id: "b17-ex3",
            question: "Cho hàm số $f(x)$ liên tục trên đoạn $[a; b]$ và $f(a) \\cdot f(b) < 0$. Số nghiệm tối thiểu của phương trình $f(x) = 0$ trên khoảng $(a; b)$ là bao nhiêu?",
            options: ["A. $0$", "B. $1$", "C. $2$", "D. $3$"],
            answer: "B. $1$",
            hint: "Nhớ lại định lý về sự tồn tại nghiệm của hàm số liên tục (định lý giá trị trung gian).",
            solution: "Theo hệ quả của định lý giá trị trung gian, nếu hàm số liên tục trên đoạn $[a; b]$ và có giá trị trái dấu tại hai đầu mút ($f(a) \\cdot f(b) < 0$) thì đồ thị phải cắt trục hoành ít nhất một lần, tức phương trình $f(x) = 0$ có ít nhất 1 nghiệm trong khoảng $(a; b)$. Phương án đúng là B."
          }
        ]
      }
    ]
  }
];

export const chaptersData: Chapter[] = rawChaptersData.map(chapter => ({
  ...chapter,
  lessons: chapter.lessons.map(lesson => ({
    ...lesson,
    exercises: generateExercisesForLesson(lesson.id, lesson.title)
  }))
}));
