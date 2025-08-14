using Newtonsoft.Json;
using Ovrosoft.Entity.Database;

var builder = WebApplication.CreateBuilder(args);
var service = builder.Services;

service.AddCors(options =>
{
    options.AddPolicy("CorsPolicy", builder =>
    {
        builder.AllowAnyHeader()
               .AllowAnyMethod()
               .SetIsOriginAllowed(host => true)
               .AllowCredentials();
    });
});

service.AddControllers().AddNewtonsoftJson(options =>
{
    options.SerializerSettings.ReferenceLoopHandling = ReferenceLoopHandling.Ignore;
});

service.AddDbContext<DbEntities>();

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler(appBuilder =>
    {
        appBuilder.Run(async context =>
        {
            context.Response.StatusCode = 500;
            context.Response.ContentType = "application/json";

            var error = new
            {
                Success = false,
                message = "An unexpected error occurred. Please try again later."
            };

            await context.Response.WriteAsJsonAsync(error);
        });
    });

    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseRouting();
app.UseCors("CorsPolicy");
app.MapControllers();
app.Run();