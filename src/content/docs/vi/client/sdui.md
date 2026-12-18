---
title: "UI khai báo (SDUI)"
description: "Kết xuất đặc tả, danh mục thành phần và trình tạo JS"
sidebar:
  order: 19
  label: "UI khai báo (SDUI)"
---

`lib/core/ui/sdui/` chuyển cây JSON spec thành Widget theo hệ thống thiết kế ứng dụng. Không cần plugin. Nguồn có thể là Dart (mẫu thẻ lặp), cấu hình từ xa (đổi bố cục không cần phát hành) hoặc tập lệnh trong sandbox fjs. Trình kết xuất chỉ đọc spec. [Cập nhật](/vi/docs/client/updates/)

## Ranh giới

| | SDUI | Ngoài SDUI |
|---|---|---|
| UI | Nút trong danh mục | Flutter Widget tùy ý |
| Kiểu | Tên token (`md`, `primary`, `titleLarge`) | Số, màu, cỡ chữ cụ thể |
| Tương tác | Tên và dữ liệu (`{'type':'navigate','route':...}`) | callback, closure, Dart |
| Khả năng | Không | Mạng, tệp, điều hướng, xác thực |

Đặc tả chỉ chứa dữ liệu, không giữ hàm hay tự gây hiệu ứng phụ. Ứng dụng chủ nhận hành động có tên qua `AppSduiActionSink` và quyết định có thực hiện và thực hiện thế nào.

## Cấu trúc tài liệu

```json
{
  "sdui": 1,
  "id": "water-bill-card",
  "data": { "title": "Điện nước" },
  "root": {
    "type": "column",
    "spacing": "md",
    "children": [
      { "type": "text", "value": "{{title}}", "style": "titleLarge" },
      { "type": "dataRow", "$each": "rooms", "title": "{{item.name}}",
        "subtitle": "{{item.balance}} CNY" }
    ]
  }
}
```

- `sdui` — sai phiên bản thì từ chối tài liệu.
- `root` — nút gốc. Có thể dùng trực tiếp một nút không có vỏ.
- `data` — dữ liệu tĩnh dự phòng cho liên kết.
- `type` + `children` — cấu trúc, khóa bắt đầu bằng `$` — điều khiển, còn lại là thuộc tính.

## Khóa điều khiển

| Khóa | Tác dụng |
|---|---|
| `$each` | Lặp nút cho từng phần tử `item`, chỉ mục `index` |
| `$as` / `$index` | Đổi tên hai liên kết |
| `$when` | Giá trị sai ẩn toàn bộ nút |
| `$key` | Khóa ổn định giữ trạng thái khi dựng lại |
| `$slot` | Vị trí con có tên cho thành phần nhiều vị trí |

`{{path}}` trong chuỗi tạo văn bản, `{"$state": "path"}` giữ kiểu số hoặc boolean ban đầu. Thứ tự tra cứu — biến cục bộ `$each` → `AppSduiStore` → `data`.

## Danh mục thành phần

| Nhóm | Thành phần |
|---|---|
| Bố cục | `column` `row` `wrap` `stack` `positioned` `padding` `sized` `expanded` `spacer` `divider` `center` `align` `box` `scroll` `list` `grid` `frame` |
| Nội dung | `text` `icon` `image` `badge` |
| Điều khiển | `button` `iconButton` `chip` `buttonRow` |
| Vùng chứa và hàng | `card` `section` `cardColumn` `dataRow` `dataCard` `flatTile` `infoRow` `expansion` |
| Biểu mẫu | `form` `submitButton` `textField` `searchField` `dropdown` `checkbox` `switchField` `radioGroup` `slider` |
| Phản hồi | `loading` `empty` `error` `progress` |

Thành phần dùng giao diện sẵn có (`AppSurfaceCard`, `AppDataRow`, `AppFilledButton`, `AppSkin.button`). Với cả ba phong cách, hệ thống thiết kế quyết định hình thức, phản hồi khi nhấn và busy/enabled. Đặc tả không thể bỏ qua các quy tắc này.

`appSduiComponentReference()` tạo danh mục máy đọc được gồm thuộc tính, kiểu và giá trị từ cùng bộ mô tả với trình xác thực.

`list` / `grid` với `items` dựng theo mẫu khi cần. Với tập ngắn, `$each` mở rộng toàn bộ cùng lúc.

## Biểu mẫu

Trường có `name` đọc và ghi `AppSduiStore`. Sau khi nhập, kho thông báo cho cây. Mọi liên kết `{{path}}` cập nhật trong cùng khung hình, không cần gọi lại trình tạo.

`form` + `submitButton` dùng xác thực Flutter `Form`. Hành động gửi chứa ảnh chụp trạng thái kho `values`.

## Hành động

```json
{ "type": "button", "label": "Thanh toán",
  "action": { "type": "navigate", "route": "/campus/waterElectricFee" } }
```

- `set`, `merge`, `reset` chỉ đổi kho trong trình kết xuất.
- Hành động khác do `AppSduiActionSink` xử lý. Điều hướng phải do ứng dụng chủ gọi `pushGuarded` / `goGuarded`.
- `action` có thể là mảng giới hạn độ dài, thực hiện theo thứ tự.
- Thành phần thêm giá trị người dùng vào dữ liệu hành động — chip `selected`, trường `value`, submit `values`.
- Không có sink thì hành động gửi tới ứng dụng chủ bị bỏ qua, thuận tiện cho xem trước.

## Hình ảnh

Mặc định chỉ cho phép tài nguyên trong gói có tiền tố hợp lệ và không có `..`. Để tải ảnh mạng, ứng dụng chủ cần bật `AppSduiImagePolicy(allowNetwork: true)`, chỉ nhận `https`. Giới hạn CDN qua `networkValidator`. Nguồn bị từ chối tạo báo lỗi và được thay bằng biểu tượng dự phòng.

## Xử lý lỗi

`AppSduiLimits` — độ sâu 32, 4096 nút, 512 nút con mỗi nút, văn bản 8192 ký tự, spec 1 MB, tập lệnh 512 KB, 512 lần lặp `$each`, 2000 mục danh sách.

| Sự cố | Kết quả |
|---|---|
| Phiên bản, thiếu `type`, vượt giới hạn hoặc giá trị ngoài JSON | Từ chối toàn bộ, trả danh sách lỗi. `AppSduiDocument` → `fallback` |
| Thành phần chưa đăng ký | Báo lỗi và bỏ qua nút hoặc đặt chỗ trống |
| Thuộc tính, kiểu hoặc token không hợp lệ | Báo lỗi và dùng giá trị dự phòng |
| Không tìm thấy đường dẫn liên kết | Chuỗi rỗng. Với `$each` — báo lỗi và bỏ qua |

`onIssue` nhận mã ổn định `AppSduiIssueCodes`. Cần gắn khi phát triển trình tạo, tùy chọn khi phát hành. `AppSduiView.validate` mặc định kiểm tra toàn cây khi gắn. Tắt để chỉ nhận lỗi kết xuất.

## Trình tạo JS

`core/scripting/sdui_js_prelude.dart` → ES module `luotopia:sdui`.

```js
import { spec, column, text, card, dataRow, each } from 'luotopia:sdui';

export function render(input) {
  return spec(column({ spacing: 'md' },
    text(input.title, { style: 'titleLarge' }),
    card({ padding: 'base' },
      dataRow({ ...each('rooms'), title: '{{item.name}}' }),
    ),
  ));
}
```

`AppSduiJsRenderer` → `AppSduiSpec`. Như bộ phân tích và công cụ tác tử, `JsBuiltinOptions.none()` tắt fetch, fs và bộ hẹn giờ, `initWithoutBridge()` loại bỏ cầu nối Dart. Mỗi lần gọi tạo engine mới với bộ nhớ 32 MB, ngăn xếp 512 KB và thời hạn cứng.

`render(input)` — hàm thuần biến đầu vào thành bố cục, không truy cập ứng dụng chủ. Mạng và thông tin xác thực cần cầu nối riêng.

`AppSduiJsFailure` — nếu thiếu engine hoặc hết giờ, dùng phương án dự phòng. Gửi chi tiết lỗi tập lệnh cho tác giả. Spec bị từ chối nghĩa là tập lệnh đã chạy nhưng kết quả không tương thích.

## Thêm thành phần

1. Thêm builder và mô tả kiểu, số nút con, thuộc tính bắt buộc vào `app_sdui_components_*.dart`.
2. Với JS, thêm builder vào prelude. Kiểm tra đồng bộ bằng `sdui_js_prelude_test.dart`.
3. Đăng ký thành phần nghiệp vụ trong danh mục tính năng ngoài `core/ui`, rồi ghép với danh mục lõi qua `merge`.

[Danh mục](/vi/docs/client/campus-sub-apps/) · [Cập nhật](/vi/docs/client/updates/) · [UI](/vi/docs/client/components/) · [Cấu hình](/vi/docs/client/cloud-control/)
