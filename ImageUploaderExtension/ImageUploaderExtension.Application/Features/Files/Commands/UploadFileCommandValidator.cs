using FluentValidation;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ImageUploaderExtension.Application.Features.Files.Commands
{
    public class UploadFileCommandValidator : AbstractValidator<UploadFileCommand>
    {
        private const int MaxFileSizeMb = 5;
        private const int MaxFileSizeBytes = MaxFileSizeMb * 1024 * 1024;
        private static readonly string[] AllowedMimeTypes = new[] { "image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp" };

        public UploadFileCommandValidator()
        {
            RuleFor(x => x.FileStream)
                .NotNull().WithMessage("Dosya gereklidir.")
                .Must(stream => stream.Length > 0).WithMessage("Dosya boş olamaz.")
                .Must(stream => stream.Length <= MaxFileSizeBytes).WithMessage($"Dosya boyutu {MaxFileSizeMb} MB'yi geçemez.");
            RuleFor(x => x.MimeType)
                .NotEmpty().WithMessage("Dosya türü gereklidir.")
                .Must(mime => AllowedMimeTypes.Contains(mime)).WithMessage("Geçersiz dosya türü. Sadece JPEG, JPG, PNG, GIF ve WEBP dosyalarına izin verilir.");
            RuleFor(x => x.FileName)
                .NotEmpty().WithMessage("Dosya adı gereklidir.")
                .MaximumLength(255).WithMessage("Dosya adı 255 karakterden uzun olamaz.");
            RuleFor(x => x.ExpirationDays)
                .GreaterThan(0).WithMessage("Geçerlilik süresi 0'dan büyük olmalıdır.")
                .LessThanOrEqualTo(30).WithMessage("Geçerlilik süresi en fazla 30 gün olabilir.");
        }
    }
}
